package com.kidstutorial.app;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Locale;

public class MainActivity extends Activity {
    private static final int REQ_MIC = 7;
    private static final int REQ_FILE = 8;

    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private SpeechRecognizer rec;
    private String pendingLang = null;
    private ValueCallback<Uri[]> fileCb;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        getWindow().setStatusBarColor(Color.parseColor("#F59E0B"));
        web = new WebView(this);
        setContentView(web);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "KidsAndroid");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, String url) {
                Uri u = Uri.parse(url);
                if ("file".equals(u.getScheme())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) { }
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                try {
                    startActivityForResult(p.createIntent(), REQ_FILE);
                } catch (Exception e) {
                    fileCb = null;
                    return false;
                }
                return true;
            }
        });
        String engine = null;
        try { getPackageManager().getPackageInfo("com.google.android.tts", 0); engine = "com.google.android.tts"; } catch (Exception e) { }
        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            @Override
            public void onInit(int status) {
                ttsReady = status == TextToSpeech.SUCCESS;
                if (ttsReady) {
                    tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                        @Override public void onStart(String id) { }
                        @Override public void onDone(String id) { js("__kt.ttsDone(" + JSONObject.quote(id) + ",null)"); }
                        @Override public void onError(String id) { js("__kt.ttsDone(" + JSONObject.quote(id) + ",'failed')"); }
                        @Override public void onStop(String id, boolean interrupted) { js("__kt.ttsDone(" + JSONObject.quote(id) + ",'viewer_stopped')"); }
                    });
                }
            }
        }, engine);
        if (saved != null) web.restoreState(saved);
        else web.loadUrl("file:///android_asset/www/index.html");
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    private void js(final String code) {
        runOnUiThread(new Runnable() {
            @Override public void run() { web.evaluateJavascript(code, null); }
        });
    }

    private void dictEvent(String type, String key, String val) {
        try {
            JSONObject o = new JSONObject();
            o.put(key, val);
            js("__kt.dict(" + JSONObject.quote(type) + "," + o.toString() + ")");
        } catch (Exception e) { }
    }

    private int setLang(String lang) {
        Locale[] tries = "en".equals(lang)
                ? new Locale[]{Locale.US, Locale.UK, Locale.ENGLISH}
                : new Locale[]{new Locale("bn", "BD"), new Locale("bn", "IN"), new Locale("bn")};
        int r = TextToSpeech.LANG_NOT_SUPPORTED;
        for (Locale l : tries) {
            r = tts.setLanguage(l);
            if (r >= TextToSpeech.LANG_AVAILABLE) return r;
        }
        return r;
    }

    private void startListening(String lang) {
        if (!SpeechRecognizer.isRecognitionAvailable(this)) {
            dictEvent("error", "code", "unavailable");
            return;
        }
        if (rec == null) {
            rec = SpeechRecognizer.createSpeechRecognizer(this);
            rec.setRecognitionListener(new RecognitionListener() {
                @Override public void onReadyForSpeech(Bundle b) { dictEvent("state", "state", "listening"); }
                @Override public void onBeginningOfSpeech() { }
                @Override public void onRmsChanged(float v) { }
                @Override public void onBufferReceived(byte[] b) { }
                @Override public void onEndOfSpeech() { }
                @Override public void onError(int err) {
                    if (err == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS) dictEvent("error", "code", "not_granted");
                    else if (err == 12 || err == 13) dictEvent("error", "code", "unavailable");
                    dictEvent("state", "state", "idle");
                }
                @Override public void onResults(Bundle b) {
                    ArrayList<String> r = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    if (r != null && !r.isEmpty()) dictEvent("final", "text", r.get(0));
                    dictEvent("state", "state", "idle");
                }
                @Override public void onPartialResults(Bundle b) {
                    ArrayList<String> r = b.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
                    if (r != null && !r.isEmpty()) dictEvent("partial", "text", r.get(0));
                }
                @Override public void onEvent(int t, Bundle b) { }
            });
        }
        String tag = "en".equals(lang) ? "en-US" : "bn-BD";
        Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, tag);
        i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, tag);
        i.putExtra("android.speech.extra.ONLY_RETURN_LANGUAGE_PREFERENCE", tag);
        i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 2500L);
        i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 2500L);
        try {
            rec.cancel();
            rec.startListening(i);
        } catch (Exception e) {
            dictEvent("error", "code", "unavailable");
            dictEvent("state", "state", "idle");
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        if (code != REQ_MIC) return;
        String lang = pendingLang;
        pendingLang = null;
        if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED && lang != null) startListening(lang);
        else {
            dictEvent("error", "code", "not_granted");
            dictEvent("state", "state", "idle");
        }
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        if (code == REQ_FILE && fileCb != null) {
            fileCb.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
            fileCb = null;
            return;
        }
        super.onActivityResult(code, result, data);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.__kt ? __kt.back() : false", new ValueCallback<String>() {
            @Override public void onReceiveValue(String v) {
                if (!"true".equals(v)) MainActivity.super.onBackPressed();
            }
        });
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (tts != null) tts.stop();
        if (rec != null) rec.cancel();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        if (rec != null) rec.destroy();
        web.destroy();
        super.onDestroy();
    }

    private class Bridge {
        @JavascriptInterface
        public boolean ttsAvailable() { return ttsReady; }

        @JavascriptInterface
        public String speak(String text, String lang, float rate, float pitch, String id, boolean first) {
            if (!ttsReady) return "unavailable";
            int r = setLang(lang);
            if (r < TextToSpeech.LANG_AVAILABLE) return "unavailable";
            tts.setSpeechRate(rate);
            tts.setPitch(pitch);
            Bundle b = new Bundle();
            int ok = tts.speak(text, first ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD, b, id);
            return ok == TextToSpeech.SUCCESS ? "" : "failed";
        }

        @JavascriptInterface
        public void stopSpeaking() { if (ttsReady) tts.stop(); }

        @JavascriptInterface
        public boolean dictationAvailable() { return SpeechRecognizer.isRecognitionAvailable(MainActivity.this); }

        @JavascriptInterface
        public void startListening(final String lang) {
            runOnUiThread(new Runnable() {
                @Override public void run() {
                    if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                        pendingLang = lang;
                        requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
                    } else {
                        MainActivity.this.startListening(lang);
                    }
                }
            });
        }

        @JavascriptInterface
        public void stopListening() {
            runOnUiThread(new Runnable() {
                @Override public void run() { if (rec != null) rec.stopListening(); }
            });
        }
    }
}
