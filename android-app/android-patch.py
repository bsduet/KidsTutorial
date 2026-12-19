"""Adapts the web version's files (copied from ../learning-app) for the Android app. Run by build.sh."""
import re, sys, os
www = sys.argv[1]
p = os.path.join(www, 'index.html'); s = open(p, encoding='utf8').read()
s = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n?', '', s)
s = s.replace('<script src="webbridge.js"></script>', '<script src="bridge.js"></script>')
assert 'bridge.js' in s and 'content.js' in s
open(p, 'w', encoding='utf8').write(s)

p = os.path.join(www, 'app.js'); s = open(p, encoding='utf8').read()
# file:///android_asset URLs don't take a ?v= cache-buster
s = s.replace("'data/img/' + x.img + '?v=2'", "'data/img/' + x.img")
# Google sign-in is blocked inside Android app views: the parent links the phone on the website instead,
# and the admin panel opens in the phone's browser.
SITE = 'https://kidstutorialweb-67d4e.web.app/'
s = s.replace('<a class="btn main" href="admin.html"', '<a class="btn main" href="' + SITE + 'admin.html"')
s = s.replace('''<span class="small muted">বাবা-মা একবার Google দিয়ে লগইন করলে বাচ্চাদের অগ্রগতি অনলাইনে সেভ হবে, ফোন বদলালেও হারাবে না।</span><button class="btn alt" data-ktsignin>Google দিয়ে যুক্ত করুন</button>''',
 '''<span class="small muted">নতুন প্রশ্ন ও পড়া অ্যাডমিন প্যানেল থেকে যোগ করলে ইন্টারনেট থাকলে এই অ্যাপে নিজে থেকেই চলে আসবে। অগ্রগতি এই ফোনেই সেভ থাকে।</span>''')
s = s.replace('অগ্রগতি এই ফোনের ব্রাউজারে সেভ থাকে।', 'অগ্রগতি এই ফোনে সেভ থাকে।')
assert SITE in s and 'data-ktsignin>' not in s and "x.img + '?v=2'" not in s
open(p, 'w', encoding='utf8').write(s)
