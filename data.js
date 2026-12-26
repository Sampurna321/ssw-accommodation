const days=[
 {
  "title": [
   "<ruby>予約<rt>よやく</rt></ruby><ruby>管理<rt>かんり</rt></ruby>",
   "Reservations"
  ],
  "p": "5–10",
  "v": [
   [
    "<ruby>予約<rt>よやく</rt></ruby>",
    "Reservation"
   ],
   [
    "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>",
    "Stay date"
   ],
   [
    "<ruby>氏名<rt>しめい</rt></ruby>",
    "Full name"
   ],
   [
    "<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>",
    "Contact details"
   ],
   [
    "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>人数<rt>にんずう</rt></ruby>",
    "Guest count"
   ],
   [
    "<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>",
    "Transport"
   ],
   [
    "<ruby>到着<rt>とうちゃく</rt></ruby>",
    "Arrival"
   ],
   [
    "<ruby>空室<rt>くうしつ</rt></ruby>",
    "Vacant room"
   ],
   [
    "<ruby>料金<rt>りょうきん</rt></ruby>",
    "Rate"
   ],
   [
    "<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>",
    "Hot spring tax"
   ],
   [
    "<ruby>変更<rt>へんこう</rt></ruby>",
    "Change"
   ],
   [
    "<ruby>問い合わせ<rt>といあわせ</rt></ruby>",
    "Inquiry"
   ],
   [
    "ノーショー",
    "No-show"
   ],
   [
    "<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>",
    "Accommodation terms"
   ]
  ],
  "q": [
   [
    [
     "<ruby>予約<rt>よやく</rt></ruby>メモ：<ruby>大人<rt>おとな</rt></ruby>2<ruby>名<rt>めい</rt></ruby>。<ruby>電車<rt>でんしゃ</rt></ruby>で<ruby>来ま<rt>きま</rt></ruby>す。<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>朝食<rt>ちょうしょく</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>です。ベッドは<ruby>別々<rt>べつべつ</rt></ruby>にしたいです。どのプランが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Booking note: Two adults arriving by train want dinner, breakfast and separate beds. Which plan fits?"
    ],
    [
     "ツイン・<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
     "Twin with two meals"
    ],
    [
     "ダブル・<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
     "Double with two meals"
    ],
    [
     "ツイン・<ruby>食事<rt>しょくじ</rt></ruby>なし",
     "Twin without meals"
    ],
    [
     "ツインはベッドが<ruby>二つ<rt>ふたつ</rt></ruby>です。<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>には<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>朝食<rt>ちょうしょく</rt></ruby>が<ruby>付き<rt>つき</rt></ruby>ます。",
     "Twin rooms have two beds. The two meals are dinner and breakfast."
    ]
   ],
   [
    [
     "<ruby>予約<rt>よやく</rt></ruby>の<ruby>電話<rt>でんわ</rt></ruby>で、<ruby>到着<rt>とうちゃく</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>に<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>情報<rt>じょうほう</rt></ruby>はどれですか。",
     "What information helps you prepare for arrival when taking a booking?"
    ],
    [
     "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>、<ruby>氏名<rt>しめい</rt></ruby>、<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>、<ruby>人数<rt>にんずう</rt></ruby>",
     "Date, name, contact and party size"
    ],
    [
     "<ruby>氏名<rt>しめい</rt></ruby>と<ruby>好き<rt>すき</rt></ruby>な<ruby>色<rt>いろ</rt></ruby>だけ",
     "Name and favorite color only"
    ],
    [
     "<ruby>前<rt>まえ</rt></ruby>のホテルの<ruby>料金<rt>りょうきん</rt></ruby>",
     "Previous hotel rate"
    ],
    [
     "<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>、<ruby>到着<rt>とうちゃく</rt></ruby><ruby>予定時刻<rt>よていじこく</rt></ruby>、<ruby>食事<rt>しょくじ</rt></ruby>のアレルギーも<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Also check transport, estimated arrival and food allergies."
    ]
   ],
   [
    [
     "「<ruby>広告<rt>こうこく</rt></ruby>の<ruby>料金<rt>りょうきん</rt></ruby>だけで<ruby>泊まれ<rt>とまれ</rt></ruby>ますか」と<ruby>聞か<rt>きか</rt></ruby>れました。どうしますか。",
     "A guest asks if the advertised rate covers everything. What do you do?"
    ],
    [
     "<ruby>税<rt>ぜい</rt></ruby>とサービス<ruby>料<rt>りょう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>する",
     "Check taxes and service charges"
    ],
    [
     "<ruby>必ず<rt>かならず</rt></ruby><ruby>全部<rt>ぜんぶ</rt></ruby><ruby>込み<rt>こみ</rt></ruby>と<ruby>答える<rt>こたえる</rt></ruby>",
     "Say everything is always included"
    ],
    [
     "<ruby>料金<rt>りょうきん</rt></ruby>は<ruby>説明<rt>せつめい</rt></ruby>しない",
     "Skip the price explanation"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>税<rt>ぜい</rt></ruby>や<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>が<ruby>別<rt>べつ</rt></ruby>の<ruby>場合<rt>ばあい</rt></ruby>があります。<ruby>部屋<rt>へや</rt></ruby>の<ruby>景色<rt>けしき</rt></ruby>や<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>内容<rt>ないよう</rt></ruby>も<ruby>正しく<rt>ただしく</rt></ruby><ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "Accommodation and bathing taxes may be extra. Describe views and meals accurately too."
    ]
   ],
   [
    [
     "<ruby>予約<rt>よやく</rt></ruby>した<ruby>人<rt>ひと</rt></ruby>が<ruby>連絡<rt>れんらく</rt></ruby>せずに<ruby>来ま<rt>きま</rt></ruby>せん。<ruby>何と<rt>なんと</rt></ruby>いいますか。",
     "A booked guest never arrives or calls. What is this called?"
    ],
    [
     "ノーショー",
     "No-show"
    ],
    [
     "デイユース",
     "Day use"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby>",
     "Consecutive nights"
    ],
    [
     "<ruby>事前<rt>じぜん</rt></ruby>に<ruby>予定<rt>よてい</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>してノーショーを<ruby>防ぎ<rt>ふせぎ</rt></ruby>ます。デイユースは<ruby>日帰り<rt>ひがえり</rt></ruby>の<ruby>利用<rt>りよう</rt></ruby>です。",
     "Confirm plans in advance to prevent no-shows. Day use involves no overnight stay."
    ]
   ],
   [
    [
     "<ruby>予約<rt>よやく</rt></ruby>を<ruby>取り消し<rt>とりけし</rt></ruby>たいとメールが<ruby>来ま<rt>きま</rt></ruby>した。まず<ruby>何を<rt>なにを</rt></ruby>しますか。",
     "A cancellation email arrives. What comes first?"
    ],
    [
     "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>と<ruby>予約者<rt>よやくしゃ</rt></ruby><ruby>名<rt>な</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>する",
     "Verify date and booking name"
    ],
    [
     "<ruby>同じ<rt>おなじ</rt></ruby><ruby>名前<rt>なまえ</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>を<ruby>全部<rt>ぜんぶ</rt></ruby><ruby>消す<rt>けす</rt></ruby>",
     "Delete all bookings under that name"
    ],
    [
     "<ruby>必ず<rt>かならず</rt></ruby><ruby>全額<rt>ぜんがく</rt></ruby>を<ruby>請求<rt>せいきゅう</rt></ruby>する",
     "Always charge the full price"
    ],
    [
     "<ruby>変更<rt>へんこう</rt></ruby>や<ruby>忘れ物<rt>わすれもの</rt></ruby>の<ruby>問い合わせ<rt>といあわせ</rt></ruby>でも<ruby>本人<rt>ほんにん</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。キャンセル<ruby>料<rt>りょう</rt></ruby>は<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>に<ruby>従い<rt>したがい</rt></ruby>ます。",
     "Verify identity for changes and lost items too. Apply the cancellation policy in the terms."
    ]
   ],
   [
    [
     "「<ruby>明日<rt>あす</rt></ruby>の<ruby>夜<rt>よる</rt></ruby>に<ruby>泊まれ<rt>とまれ</rt></ruby>ますか」と<ruby>聞か<rt>きか</rt></ruby>れました。<ruby>最初<rt>さいしょ</rt></ruby>にすることはどれですか。",
     "A caller asks to stay tomorrow night. What should you do first?"
    ],
    [
     "<ruby>明日<rt>あす</rt></ruby>の<ruby>空室<rt>くうしつ</rt></ruby>を<ruby>調べる<rt>しらべる</rt></ruby>",
     "Check tomorrow’s vacancies"
    ],
    [
     "<ruby>料金<rt>りょうきん</rt></ruby>を<ruby>先に<rt>さきに</rt></ruby><ruby>受け取る<rt>うけとる</rt></ruby>",
     "Collect payment first"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>できると<ruby>約束<rt>やくそく</rt></ruby>する",
     "Promise a room"
    ],
    [
     "<ruby>空室<rt>くうしつ</rt></ruby>は<ruby>使える<rt>つかえる</rt></ruby><ruby>部屋<rt>へや</rt></ruby>があることです。<ruby>満室<rt>まんしつ</rt></ruby>ならその<ruby>日<rt>ひ</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>は<ruby>受け<rt>うけ</rt></ruby>られません。",
     "Vacancy means a room is available. Do not accept a booking for a full date."
    ]
   ],
   [
    [
     "<ruby>一人<rt>ひとり</rt></ruby>で<ruby>一泊<rt>いっぱく</rt></ruby>。<ruby>小さい<rt>ちいさい</rt></ruby>ベッド<ruby>一つ<rt>ひとつ</rt></ruby>で<ruby>十分<rt>じゅうぶん</rt></ruby>です。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "One guest needs just one small bed overnight. Which option fits?"
    ],
    [
     "シングル",
     "Single"
    ],
    [
     "ツイン",
     "Twin"
    ],
    [
     "デイユース",
     "Day use"
    ],
    [
     "<ruby>一人<rt>ひとり</rt></ruby><ruby>用<rt>よう</rt></ruby>のベッドが<ruby>一つ<rt>ひとつ</rt></ruby>です。",
     "A single has one single bed."
    ]
   ],
   [
    [
     "<ruby>友人<rt>ゆうじん</rt></ruby>と<ruby>二人<rt>ふたり</rt></ruby>で<ruby>一泊<rt>いっぱく</rt></ruby>。<ruby>別々<rt>べつべつ</rt></ruby>のベッドが<ruby>必要<rt>ひつよう</rt></ruby>です。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Two friends staying overnight want separate beds. Which option fits?"
    ],
    [
     "ツイン",
     "Twin"
    ],
    [
     "デイユース",
     "Day use"
    ],
    [
     "シングル",
     "Single"
    ],
    [
     "ベッドを<ruby>二台<rt>にだい</rt></ruby><ruby>用意<rt>ようい</rt></ruby>します。",
     "They need two beds."
    ]
   ],
   [
    [
     "<ruby>昼<rt>ひる</rt></ruby>に<ruby>休ん<rt>やすん</rt></ruby>で<ruby>夕方<rt>ゆうがた</rt></ruby>に<ruby>帰り<rt>かえり</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A visitor wants to rest at noon and leave that evening. Which option fits?"
    ],
    [
     "デイユース",
     "Day use"
    ],
    [
     "シングル",
     "Single"
    ],
    [
     "ツイン",
     "Twin"
    ],
    [
     "<ruby>夜<rt>よる</rt></ruby>は<ruby>泊まり<rt>とまり</rt></ruby>ません。",
     "There is no overnight stay."
    ]
   ],
   [
    [
     "「この<ruby>町<rt>まち</rt></ruby>の<ruby>秋祭り<rt>あきまつり</rt></ruby>はいつですか」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "When is this town’s autumn festival?"
    ],
    [
     "<ruby>地域<rt>ちいき</rt></ruby>の<ruby>行事<rt>ぎょうじ</rt></ruby>",
     "Local events"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby>からの<ruby>景色<rt>けしき</rt></ruby>",
     "Room view"
    ],
    [
     "<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>内容<rt>ないよう</rt></ruby>",
     "Meal details"
    ],
    [
     "<ruby>地元<rt>じもと</rt></ruby>の<ruby>予定<rt>よてい</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Consult the local calendar."
    ]
   ],
   [
    [
     "「<ruby>窓<rt>まど</rt></ruby>から<ruby>山<rt>やま</rt></ruby>が<ruby>見える<rt>みえる</rt></ruby>のはどの<ruby>部屋<rt>へや</rt></ruby>ですか」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Which rooms face the mountains?"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby>からの<ruby>景色<rt>けしき</rt></ruby>",
     "Room view"
    ],
    [
     "<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>内容<rt>ないよう</rt></ruby>",
     "Meal details"
    ],
    [
     "<ruby>地域<rt>ちいき</rt></ruby>の<ruby>行事<rt>ぎょうじ</rt></ruby>",
     "Local events"
    ],
    [
     "<ruby>部屋<rt>へや</rt></ruby>の<ruby>向き<rt>むき</rt></ruby>で<ruby>変わり<rt>かわり</rt></ruby>ます。",
     "It depends on which way the room faces."
    ]
   ],
   [
    [
     "「<ruby>朝ご飯<rt>あさごはん</rt></ruby>はパンですか、<ruby>ご飯<rt>ごはん</rt></ruby>ですか」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Do you serve bread or rice at breakfast?"
    ],
    [
     "<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>内容<rt>ないよう</rt></ruby>",
     "Meal details"
    ],
    [
     "<ruby>地域<rt>ちいき</rt></ruby>の<ruby>行事<rt>ぎょうじ</rt></ruby>",
     "Local events"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby>からの<ruby>景色<rt>けしき</rt></ruby>",
     "Room view"
    ],
    [
     "<ruby>朝食<rt>ちょうしょく</rt></ruby>のメニューを<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Check the breakfast menu."
    ]
   ],
   [
    [
     "「<ruby>昨日<rt>きのう</rt></ruby>、<ruby>部屋<rt>へや</rt></ruby>に<ruby>傘<rt>かさ</rt></ruby>を<ruby>忘れ<rt>わすれ</rt></ruby>ました」という<ruby>電話<rt>でんわ</rt></ruby>です。まだ<ruby>本人<rt>ほんにん</rt></ruby>が<ruby>分かり<rt>わかり</rt></ruby>ません。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Someone reports an umbrella left yesterday. You have not identified the caller. Which option fits?"
    ],
    [
     "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>と<ruby>予約者<rt>よやくしゃ</rt></ruby><ruby>名<rt>な</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Ask for stay date and booking name"
    ],
    [
     "<ruby>変更<rt>へんこう</rt></ruby><ruby>後<rt>あと</rt></ruby>の<ruby>人数<rt>にんずう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>する",
     "Verify the updated party size"
    ],
    [
     "<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>と<ruby>到着<rt>とうちゃく</rt></ruby><ruby>予定<rt>よてい</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Ask about transport and arrival time"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby>の<ruby>記録<rt>きろく</rt></ruby>と<ruby>照らし合わせ<rt>てらしあわせ</rt></ruby>ます。",
     "Match the details against stay records."
    ]
   ],
   [
    [
     "<ruby>本人<rt>ほんにん</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>の<ruby>後<rt>あと</rt></ruby>、「<ruby>一人<rt>ひとり</rt></ruby><ruby>増え<rt>ふえ</rt></ruby>ます」と<ruby>言わ<rt>いわ</rt></ruby>れました。<ruby>部屋<rt>へや</rt></ruby>の<ruby>定員<rt>ていいん</rt></ruby>を<ruby>調べる<rt>しらべる</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>何を<rt>なにを</rt></ruby>しますか。",
     "A verified guest adds one person. What number should you establish before checking room capacity?"
    ],
    [
     "<ruby>変更<rt>へんこう</rt></ruby><ruby>後<rt>あと</rt></ruby>の<ruby>人数<rt>にんずう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>する",
     "Verify the updated party size"
    ],
    [
     "<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>と<ruby>到着<rt>とうちゃく</rt></ruby><ruby>予定<rt>よてい</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Ask about transport and arrival time"
    ],
    [
     "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>と<ruby>予約者<rt>よやくしゃ</rt></ruby><ruby>名<rt>な</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Ask for stay date and booking name"
    ],
    [
     "<ruby>大人<rt>おとな</rt></ruby>と<ruby>子ども<rt>こども</rt></ruby>の<ruby>合計<rt>ごうけい</rt></ruby>を<ruby>確かめ<rt>たしかめ</rt></ruby>ます。",
     "Verify the total including children."
    ]
   ],
   [
    [
     "「<ruby>駅<rt>えき</rt></ruby>からの<ruby>送迎<rt>そうげい</rt></ruby>をお<ruby>願い<rt>ねがい</rt></ruby>します」と<ruby>言わ<rt>いわ</rt></ruby>れました。<ruby>送迎<rt>そうげい</rt></ruby>の<ruby>時刻<rt>じこく</rt></ruby>を<ruby>決める<rt>きめる</rt></ruby>ためには？",
     "A guest requests station pickup. How do you decide when to meet them?"
    ],
    [
     "<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>と<ruby>到着<rt>とうちゃく</rt></ruby><ruby>予定<rt>よてい</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Ask about transport and arrival time"
    ],
    [
     "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>と<ruby>予約者<rt>よやくしゃ</rt></ruby><ruby>名<rt>な</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Ask for stay date and booking name"
    ],
    [
     "<ruby>変更<rt>へんこう</rt></ruby><ruby>後<rt>あと</rt></ruby>の<ruby>人数<rt>にんずう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>する",
     "Verify the updated party size"
    ],
    [
     "<ruby>列車<rt>れっしゃ</rt></ruby><ruby>名<rt>めい</rt></ruby>と<ruby>着く<rt>つく</rt></ruby><ruby>時間<rt>じかん</rt></ruby>が<ruby>分かる<rt>わかる</rt></ruby>と<ruby>準備<rt>じゅんび</rt></ruby>できます。",
     "The train and arrival time help plan pickup."
    ]
   ],
   [
    [
     "「<ruby>泊まる<rt>とまる</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>部屋<rt>へや</rt></ruby>を<ruby>押さえる<rt>おさえる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Securing a room in advance”?"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>",
     "Reservation"
    ],
    [
     "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>",
     "Stay date"
    ],
    [
     "<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>",
     "Contact details"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>は「<ruby>泊まる<rt>とまる</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>部屋<rt>へや</rt></ruby>を<ruby>押さえる<rt>おさえる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Reservation — Securing a room in advance."
    ]
   ],
   [
    [
     "「<ruby>予約<rt>よやく</rt></ruby><ruby>表<rt>ひょう</rt></ruby>で、<ruby>実際<rt>じっさい</rt></ruby>に<ruby>泊まる<rt>とまる</rt></ruby><ruby>日付<rt>ひづけ</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The date a guest stays, even if booked earlier”?"
    ],
    [
     "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>",
     "Stay date"
    ],
    [
     "<ruby>氏名<rt>しめい</rt></ruby>",
     "Full name"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>人数<rt>にんずう</rt></ruby>",
     "Guest count"
    ],
    [
     "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>は「<ruby>予約<rt>よやく</rt></ruby><ruby>表<rt>ひょう</rt></ruby>で、<ruby>実際<rt>じっさい</rt></ruby>に<ruby>泊まる<rt>とまる</rt></ruby><ruby>日付<rt>ひづけ</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Stay date — The date a guest stays, even if booked earlier."
    ]
   ],
   [
    [
     "「<ruby>名字<rt>みょうじ</rt></ruby>と<ruby>下の名前<rt>したのなまえ</rt></ruby>の<ruby>両方<rt>りょうほう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Both family and given names”?"
    ],
    [
     "<ruby>氏名<rt>しめい</rt></ruby>",
     "Full name"
    ],
    [
     "<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>",
     "Contact details"
    ],
    [
     "<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>",
     "Transport"
    ],
    [
     "<ruby>氏名<rt>しめい</rt></ruby>は「<ruby>名字<rt>みょうじ</rt></ruby>と<ruby>下の名前<rt>したのなまえ</rt></ruby>の<ruby>両方<rt>りょうほう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Full name — Both family and given names."
    ]
   ],
   [
    [
     "「<ruby>電話番号<rt>でんわばんごう</rt></ruby>やメールアドレスなど」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A phone number or email where a guest can be reached”?"
    ],
    [
     "<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>",
     "Contact details"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>人数<rt>にんずう</rt></ruby>",
     "Guest count"
    ],
    [
     "<ruby>到着<rt>とうちゃく</rt></ruby>",
     "Arrival"
    ],
    [
     "<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>は「<ruby>電話番号<rt>でんわばんごう</rt></ruby>やメールアドレスなど」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Contact details — A phone number or email where a guest can be reached."
    ]
   ],
   [
    [
     "「<ruby>大人<rt>おとな</rt></ruby>と<ruby>子ども<rt>こども</rt></ruby>を<ruby>合わせ<rt>あわせ</rt></ruby>て<ruby>何名<rt>なんめい</rt></ruby><ruby>泊まる<rt>とまる</rt></ruby>か」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The total number staying, including children”?"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>人数<rt>にんずう</rt></ruby>",
     "Guest count"
    ],
    [
     "<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>",
     "Transport"
    ],
    [
     "<ruby>空室<rt>くうしつ</rt></ruby>",
     "Vacant room"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>人数<rt>にんずう</rt></ruby>は「<ruby>大人<rt>おとな</rt></ruby>と<ruby>子ども<rt>こども</rt></ruby>を<ruby>合わせ<rt>あわせ</rt></ruby>て<ruby>何名<rt>なんめい</rt></ruby><ruby>泊まる<rt>とまる</rt></ruby>か」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Guest count — The total number staying, including children."
    ]
   ],
   [
    [
     "「<ruby>電車<rt>でんしゃ</rt></ruby>、バス、<ruby>自家<rt>じか</rt></ruby><ruby>用<rt>よう</rt></ruby><ruby>車<rt>しゃ</rt></ruby>など」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Train, bus or private car, for example”?"
    ],
    [
     "<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>",
     "Transport"
    ],
    [
     "<ruby>到着<rt>とうちゃく</rt></ruby>",
     "Arrival"
    ],
    [
     "<ruby>料金<rt>りょうきん</rt></ruby>",
     "Rate"
    ],
    [
     "<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>は「<ruby>電車<rt>でんしゃ</rt></ruby>、バス、<ruby>自家<rt>じか</rt></ruby><ruby>用<rt>よう</rt></ruby><ruby>車<rt>しゃ</rt></ruby>など」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Transport — Train, bus or private car, for example."
    ]
   ],
   [
    [
     "「<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>施設<rt>しせつ</rt></ruby>に<ruby>着く<rt>つく</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The guest reaching the property”?"
    ],
    [
     "<ruby>到着<rt>とうちゃく</rt></ruby>",
     "Arrival"
    ],
    [
     "<ruby>空室<rt>くうしつ</rt></ruby>",
     "Vacant room"
    ],
    [
     "<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>",
     "Hot spring tax"
    ],
    [
     "<ruby>到着<rt>とうちゃく</rt></ruby>は「<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>施設<rt>しせつ</rt></ruby>に<ruby>着く<rt>つく</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Arrival — The guest reaching the property."
    ]
   ],
   [
    [
     "「まだ<ruby>売れ<rt>うれ</rt></ruby>ていない、<ruby>利用<rt>りよう</rt></ruby>できる<ruby>部屋<rt>へや</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “An available room that has yet to sell”?"
    ],
    [
     "<ruby>空室<rt>くうしつ</rt></ruby>",
     "Vacant room"
    ],
    [
     "<ruby>料金<rt>りょうきん</rt></ruby>",
     "Rate"
    ],
    [
     "<ruby>変更<rt>へんこう</rt></ruby>",
     "Change"
    ],
    [
     "<ruby>空室<rt>くうしつ</rt></ruby>は「まだ<ruby>売れ<rt>うれ</rt></ruby>ていない、<ruby>利用<rt>りよう</rt></ruby>できる<ruby>部屋<rt>へや</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Vacant room — An available room that has yet to sell."
    ]
   ],
   [
    [
     "「サービスを<ruby>利用<rt>りよう</rt></ruby>するために<ruby>払う<rt>はらう</rt></ruby><ruby>金額<rt>きんがく</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The amount charged for a service”?"
    ],
    [
     "<ruby>料金<rt>りょうきん</rt></ruby>",
     "Rate"
    ],
    [
     "<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>",
     "Hot spring tax"
    ],
    [
     "<ruby>問い合わせ<rt>といあわせ</rt></ruby>",
     "Inquiry"
    ],
    [
     "<ruby>料金<rt>りょうきん</rt></ruby>は「サービスを<ruby>利用<rt>りよう</rt></ruby>するために<ruby>払う<rt>はらう</rt></ruby><ruby>金額<rt>きんがく</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Rate — The amount charged for a service."
    ]
   ],
   [
    [
     "「<ruby>温泉<rt>おんせん</rt></ruby>に<ruby>入る<rt>はいる</rt></ruby>ことに<ruby>関係<rt>かんけい</rt></ruby>する<ruby>地方税<rt>ちほうぜい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A local tax related to using hot springs”?"
    ],
    [
     "<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>",
     "Hot spring tax"
    ],
    [
     "<ruby>変更<rt>へんこう</rt></ruby>",
     "Change"
    ],
    [
     "ノーショー",
     "No-show"
    ],
    [
     "<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>は「<ruby>温泉<rt>おんせん</rt></ruby>に<ruby>入る<rt>はいる</rt></ruby>ことに<ruby>関係<rt>かんけい</rt></ruby>する<ruby>地方税<rt>ちほうぜい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Hot spring tax — A local tax related to using hot springs."
    ]
   ],
   [
    [
     "「<ruby>予約<rt>よやく</rt></ruby>を<ruby>残し<rt>のこし</rt></ruby>て<ruby>日付<rt>ひづけ</rt></ruby>や<ruby>人数<rt>にんずう</rt></ruby>を<ruby>直す<rt>なおす</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Keeping a booking but revising dates or numbers”?"
    ],
    [
     "<ruby>変更<rt>へんこう</rt></ruby>",
     "Change"
    ],
    [
     "<ruby>問い合わせ<rt>といあわせ</rt></ruby>",
     "Inquiry"
    ],
    [
     "<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>",
     "Accommodation terms"
    ],
    [
     "<ruby>変更<rt>へんこう</rt></ruby>は「<ruby>予約<rt>よやく</rt></ruby>を<ruby>残し<rt>のこし</rt></ruby>て<ruby>日付<rt>ひづけ</rt></ruby>や<ruby>人数<rt>にんずう</rt></ruby>を<ruby>直す<rt>なおす</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Change — Keeping a booking but revising dates or numbers."
    ]
   ],
   [
    [
     "「「<ruby>海<rt>うみ</rt></ruby>が<ruby>見え<rt>みえ</rt></ruby>ますか」など、<ruby>詳しく<rt>くわしく</rt></ruby><ruby>知る<rt>しる</rt></ruby>ための<ruby>質問<rt>しつもん</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A request for details such as whether the sea is visible”?"
    ],
    [
     "<ruby>問い合わせ<rt>といあわせ</rt></ruby>",
     "Inquiry"
    ],
    [
     "ノーショー",
     "No-show"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>",
     "Reservation"
    ],
    [
     "<ruby>問い合わせ<rt>といあわせ</rt></ruby>は「「<ruby>海<rt>うみ</rt></ruby>が<ruby>見え<rt>みえ</rt></ruby>ますか」など、<ruby>詳しく<rt>くわしく</rt></ruby><ruby>知る<rt>しる</rt></ruby>ための<ruby>質問<rt>しつもん</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Inquiry — A request for details such as whether the sea is visible."
    ]
   ],
   [
    [
     "「<ruby>予約<rt>よやく</rt></ruby>があるのに<ruby>連絡<rt>れんらく</rt></ruby>もなく<ruby>現れ<rt>あらわれ</rt></ruby>ないこと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Failing to arrive for a booking without contacting the hotel”?"
    ],
    [
     "ノーショー",
     "No-show"
    ],
    [
     "<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>",
     "Accommodation terms"
    ],
    [
     "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>",
     "Stay date"
    ],
    [
     "ノーショーは「<ruby>予約<rt>よやく</rt></ruby>があるのに<ruby>連絡<rt>れんらく</rt></ruby>もなく<ruby>現れ<rt>あらわれ</rt></ruby>ないこと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "No-show — Failing to arrive for a booking without contacting the hotel."
    ]
   ],
   [
    [
     "「<ruby>予約<rt>よやく</rt></ruby>や<ruby>取り消し<rt>とりけし</rt></ruby>などの<ruby>条件<rt>じょうけん</rt></ruby>を<ruby>定め<rt>さだめ</rt></ruby>た<ruby>宿<rt>やど</rt></ruby>の<ruby>規則<rt>きそく</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The property’s rules governing bookings and cancellations”?"
    ],
    [
     "<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>",
     "Accommodation terms"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>",
     "Reservation"
    ],
    [
     "<ruby>氏名<rt>しめい</rt></ruby>",
     "Full name"
    ],
    [
     "<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>は「<ruby>予約<rt>よやく</rt></ruby>や<ruby>取り消し<rt>とりけし</rt></ruby>などの<ruby>条件<rt>じょうけん</rt></ruby>を<ruby>定め<rt>さだめ</rt></ruby>た<ruby>宿<rt>やど</rt></ruby>の<ruby>規則<rt>きそく</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Accommodation terms — The property’s rules governing bookings and cancellations."
    ]
   ]
  ],
  "base": 6,
  "terms": 15
 },
 {
  "title": [
   "チェックイン",
   "Check-in"
  ],
  "p": "11–14",
  "v": [
   [
    "<ruby>身だしなみ<rt>みだしなみ</rt></ruby>",
    "Grooming"
   ],
   [
    "<ruby>姿勢<rt>しせい</rt></ruby>",
    "Posture"
   ],
   [
    "<ruby>言葉<rt>ことば</rt></ruby><ruby>遣い<rt>つかい</rt></ruby>",
    "Choice of words"
   ],
   [
    "<ruby>予約<rt>よやく</rt></ruby><ruby>内容<rt>ないよう</rt></ruby>",
    "Booking details"
   ],
   [
    "<ruby>有無<rt>うむ</rt></ruby>",
    "Presence or absence"
   ],
   [
    "<ruby>館内<rt>かんない</rt></ruby>",
    "Inside the building"
   ],
   [
    "<ruby>設備<rt>せつび</rt></ruby>",
    "Facilities"
   ],
   [
    "<ruby>非常口<rt>ひじょうぐち</rt></ruby>",
    "Emergency exit"
   ],
   [
    "<ruby>避難<rt>ひなん</rt></ruby><ruby>経路<rt>けいろ</rt></ruby>",
    "Evacuation route"
   ],
   [
    "<ruby>住所<rt>じゅうしょ</rt></ruby>",
    "Address"
   ],
   [
    "<ruby>旅券番号<rt>りょけんばんごう</rt></ruby>",
    "Passport number"
   ]
  ],
  "q": [
   [
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>表<rt>ひょう</rt></ruby>には「<ruby>田中様<rt>たなかさま</rt></ruby>、3<ruby>名<rt>めい</rt></ruby>、<ruby>朝食<rt>ちょうしょく</rt></ruby><ruby>付き<rt>つき</rt></ruby>」とあります。<ruby>田中様<rt>たなかさま</rt></ruby>は「<ruby>4人<rt>よにん</rt></ruby>です」と<ruby>言い<rt>いい</rt></ruby>ました。<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>渡す<rt>わたす</rt></ruby><ruby>前<rt>まえ</rt></ruby>にどうしますか。",
     "The booking lists Tanaka, three people with breakfast. Four arrive. What should you do before handing over a key?"
    ],
    [
     "<ruby>人数<rt>にんずう</rt></ruby>と<ruby>部屋<rt>へや</rt></ruby>の<ruby>定員<rt>ていいん</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>する",
     "Check party size and room capacity"
    ],
    [
     "3<ruby>名<rt>めい</rt></ruby>のままにする",
     "Leave it at three"
    ],
    [
     "<ruby>別<rt>べつ</rt></ruby>の<ruby>田中様<rt>たなかさま</rt></ruby>の<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>渡す<rt>わたす</rt></ruby>",
     "Give another Tanaka’s key"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>の<ruby>有無<rt>うむ</rt></ruby>、<ruby>氏名<rt>しめい</rt></ruby>、<ruby>人数<rt>にんずう</rt></ruby>、プランを<ruby>お客様<rt>おきゃくさま</rt></ruby>と<ruby>確認<rt>かくにん</rt></ruby>してから<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>渡し<rt>わたし</rt></ruby>ます。",
     "Verify the booking, name, number and plan with the guest before giving the key."
    ]
   ],
   [
    [
     "<ruby>受付<rt>うけつけ</rt></ruby>で<ruby>良い<rt>よい</rt></ruby><ruby>印象<rt>いんしょう</rt></ruby>を<ruby>与える<rt>あたえる</rt></ruby>のはどれですか。",
     "What makes a good first impression at reception?"
    ],
    [
     "<ruby>清潔<rt>せいけつ</rt></ruby>な<ruby>服<rt>ふく</rt></ruby>で<ruby>背筋<rt>せすじ</rt></ruby>を<ruby>伸ばす<rt>のばす</rt></ruby>",
     "Wear clean clothes and stand straight"
    ],
    [
     "<ruby>机<rt>つくえ</rt></ruby>に<ruby>寄りかかる<rt>よりかかる</rt></ruby>",
     "Lean on the desk"
    ],
    [
     "<ruby>友達<rt>ともだち</rt></ruby>のように<ruby>話す<rt>はなす</rt></ruby>",
     "Talk as to a close friend"
    ],
    [
     "<ruby>身だしなみ<rt>みだしなみ</rt></ruby>、<ruby>姿勢<rt>しせい</rt></ruby>、<ruby>丁寧<rt>ていねい</rt></ruby>な<ruby>言葉<rt>ことば</rt></ruby><ruby>遣い<rt>つかい</rt></ruby>が<ruby>大切<rt>たいせつ</rt></ruby>です。",
     "Grooming, posture and polite speech matter."
    ]
   ],
   [
    [
     "<ruby>日本<rt>にほん</rt></ruby>に<ruby>住所<rt>じゅうしょ</rt></ruby>がない<ruby>外国人<rt>がいこくじん</rt></ruby>の<ruby>お客様<rt>おきゃくさま</rt></ruby>です。<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>者<rt>しゃ</rt></ruby><ruby>名簿<rt>めいぼ</rt></ruby>に<ruby>追加<rt>ついか</rt></ruby>する<ruby>情報<rt>じょうほう</rt></ruby>はどれですか。",
     "A foreign visitor has no address in Japan. Which additional details go in the guest register?"
    ],
    [
     "<ruby>国籍<rt>こくせき</rt></ruby>と<ruby>旅券番号<rt>りょけんばんごう</rt></ruby>",
     "Nationality and passport number"
    ],
    [
     "<ruby>勤務<rt>きんむ</rt></ruby><ruby>先<rt>さき</rt></ruby>の<ruby>売上<rt>うりあげ</rt></ruby>",
     "Employer revenue"
    ],
    [
     "<ruby>航空<rt>こうくう</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>と<ruby>座席<rt>ざせき</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>",
     "Airline and seat"
    ],
    [
     "この<ruby>場合<rt>ばあい</rt></ruby>はパスポートの<ruby>提示<rt>ていじ</rt></ruby>をお<ruby>願い<rt>ねがい</rt></ruby>し、コピーを<ruby>保管<rt>ほかん</rt></ruby>します。",
     "For this case, request the passport and retain a copy."
    ]
   ],
   [
    [
     "<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>渡す<rt>わたす</rt></ruby><ruby>時<rt>とき</rt></ruby>、<ruby>安全<rt>あんぜん</rt></ruby>のために<ruby>何を<rt>なにを</rt></ruby><ruby>案内<rt>あんない</rt></ruby>しますか。",
     "What safety information should accompany the key?"
    ],
    [
     "<ruby>非常口<rt>ひじょうぐち</rt></ruby>と<ruby>避難<rt>ひなん</rt></ruby><ruby>経路<rt>けいろ</rt></ruby>",
     "Emergency exits and evacuation routes"
    ],
    [
     "<ruby>事務所<rt>じむしょ</rt></ruby>の<ruby>暗証<rt>あんしょう</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>",
     "Office access code"
    ],
    [
     "<ruby>他<rt>ほか</rt></ruby>の<ruby>お客様<rt>おきゃくさま</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>",
     "Other guests’ rooms"
    ],
    [
     "<ruby>部屋<rt>へや</rt></ruby>への<ruby>行き<rt>いき</rt></ruby><ruby>方<rt>かた</rt></ruby>、<ruby>設備<rt>せつび</rt></ruby>の<ruby>場所<rt>ばしょ</rt></ruby>や<ruby>利用時間<rt>りようじかん</rt></ruby>も<ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "Also explain directions to the room, facility locations and opening hours."
    ]
   ],
   [
    [
     "<ruby>案内<rt>あんない</rt></ruby>には「チェックイン<ruby>15時<rt>じゅうごじ</rt></ruby>、チェックアウト<ruby>翌日<rt>よくじつ</rt></ruby><ruby>10時<rt>じゅうじ</rt></ruby>」とあります。<ruby>通常<rt>つうじょう</rt></ruby>、<ruby>何時<rt>なんじ</rt></ruby>から<ruby>部屋<rt>へや</rt></ruby>を<ruby>使え<rt>つかえ</rt></ruby>ますか。",
     "The notice says check-in 15:00 and checkout 10:00 next day. When does normal room access start?"
    ],
    [
     "<ruby>午後<rt>ごご</rt></ruby><ruby>3時<rt>さんじ</rt></ruby>",
     "3 pm"
    ],
    [
     "<ruby>午前<rt>ごぜん</rt></ruby><ruby>10時<rt>じゅうじ</rt></ruby>",
     "10 am"
    ],
    [
     "<ruby>午後<rt>ごご</rt></ruby><ruby>5時<rt>ごじ</rt></ruby>",
     "5 pm"
    ],
    [
     "<ruby>利用時間<rt>りようじかん</rt></ruby>は<ruby>施設<rt>しせつ</rt></ruby>によって<ruby>違う<rt>ちがう</rt></ruby>ので、<ruby>予約<rt>よやく</rt></ruby>の<ruby>条件<rt>じょうけん</rt></ruby>を<ruby>見<rt>み</rt></ruby>ます。",
     "Hours vary by property. Check the terms of the booking."
    ]
   ],
   [
    [
     "<ruby>予約<rt>よやく</rt></ruby>が<ruby>見つかり<rt>みつかり</rt></ruby>ません。どの<ruby>聞き方<rt>ききかた</rt></ruby>が<ruby>丁寧<rt>ていねい</rt></ruby>ですか。",
     "You cannot find the booking. Which request is polite?"
    ],
    [
     "<ruby>恐れ入り<rt>おそれいり</rt></ruby>ますが、ご<ruby>予約<rt>よやく</rt></ruby>のお<ruby>名前<rt>なまえ</rt></ruby>をもう<ruby>一度<rt>いちど</rt></ruby>お<ruby>願い<rt>ねがい</rt></ruby>します",
     "May I please have the booking name again?"
    ],
    [
     "<ruby>名前<rt>なまえ</rt></ruby>、もう<ruby>一回<rt>いっかい</rt></ruby>",
     "Name again"
    ],
    [
     "<ruby>本当<rt>ほんとう</rt></ruby>に<ruby>予約<rt>よやく</rt></ruby>したの",
     "Did you really book?"
    ],
    [
     "<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>聞い<rt>きい</rt></ruby>て、<ruby>日付<rt>ひづけ</rt></ruby>や<ruby>予約<rt>よやく</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>も<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Ask politely and check the date and booking reference too."
    ]
   ],
   [
    [
     "<ruby>到着<rt>とうちゃく</rt></ruby>した<ruby>方<rt>ほう</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>を<ruby>聞き<rt>きき</rt></ruby>ました。まだ<ruby>予約<rt>よやく</rt></ruby><ruby>表<rt>ひょう</rt></ruby>を<ruby>見<rt>み</rt></ruby>ていません。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You have a name but have yet to check the arrivals list. Which option fits?"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>を<ruby>調べる<rt>しらべる</rt></ruby>",
     "Look up the booking"
    ],
    [
     "<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>渡す<rt>わたす</rt></ruby>",
     "Hand over the key"
    ],
    [
     "<ruby>館内<rt>かんない</rt></ruby>を<ruby>案内<rt>あんない</rt></ruby>する",
     "Explain the facilities"
    ],
    [
     "<ruby>名前<rt>なまえ</rt></ruby>と<ruby>日付<rt>ひづけ</rt></ruby>を<ruby>照らし合わせ<rt>てらしあわせ</rt></ruby>ます。",
     "Match the name and date."
    ]
   ],
   [
    [
     "<ruby>受付<rt>うけつけ</rt></ruby>と<ruby>部屋<rt>へや</rt></ruby>の<ruby>説明<rt>せつめい</rt></ruby>が<ruby>終わり<rt>おわり</rt></ruby>ました。カードキーはまだ<ruby>手元<rt>てもと</rt></ruby>にあります。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Registration and directions are complete. You still hold the key card. Which option fits?"
    ],
    [
     "<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>渡す<rt>わたす</rt></ruby>",
     "Hand over the key"
    ],
    [
     "<ruby>館内<rt>かんない</rt></ruby>を<ruby>案内<rt>あんない</rt></ruby>する",
     "Explain the facilities"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>を<ruby>調べる<rt>しらべる</rt></ruby>",
     "Look up the booking"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>に<ruby>向け<rt>むけ</rt></ruby>て<ruby>両手<rt>りょうて</rt></ruby>で<ruby>渡し<rt>わたし</rt></ruby>ます。",
     "Present it with both hands facing the guest."
    ]
   ],
   [
    [
     "「<ruby>鍵<rt>かぎ</rt></ruby>は<ruby>受け取り<rt>うけとり</rt></ruby>ました。<ruby>朝食<rt>ちょうしょく</rt></ruby><ruby>会場<rt>かいじょう</rt></ruby>はどこですか」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "I have my key. Where is breakfast served?"
    ],
    [
     "<ruby>館内<rt>かんない</rt></ruby>を<ruby>案内<rt>あんない</rt></ruby>する",
     "Explain the facilities"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>を<ruby>調べる<rt>しらべる</rt></ruby>",
     "Look up the booking"
    ],
    [
     "<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>渡す<rt>わたす</rt></ruby>",
     "Hand over the key"
    ],
    [
     "<ruby>場所<rt>ばしょ</rt></ruby>と<ruby>時間<rt>じかん</rt></ruby>を<ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "Give the location and hours."
    ]
   ],
   [
    [
     "<ruby>退室<rt>たいしつ</rt></ruby>は<ruby>午前<rt>ごぜん</rt></ruby><ruby>11時<rt>じゅういちじ</rt></ruby>まで。<ruby>1時間<rt>いちじかん</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>出る<rt>でる</rt></ruby><ruby>予定<rt>よてい</rt></ruby>です。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Checkout is by 11 am. The guest plans to leave an hour early. Which option fits?"
    ],
    [
     "<ruby>午前<rt>ごぜん</rt></ruby><ruby>10時<rt>じゅうじ</rt></ruby>",
     "10 am"
    ],
    [
     "<ruby>午後<rt>ごご</rt></ruby><ruby>2時<rt>にじ</rt></ruby>",
     "2 pm"
    ],
    [
     "<ruby>午後<rt>ごご</rt></ruby><ruby>3時<rt>さんじ</rt></ruby>",
     "3 pm"
    ],
    [
     "<ruby>11時<rt>じゅういちじ</rt></ruby>の<ruby>1時間<rt>いちじかん</rt></ruby><ruby>前<rt>まえ</rt></ruby>です。",
     "Subtract one hour from 11 am."
    ]
   ],
   [
    [
     "<ruby>午後<rt>ごご</rt></ruby><ruby>3時<rt>さんじ</rt></ruby>から<ruby>入室<rt>にゅうしつ</rt></ruby>できます。<ruby>お客様<rt>おきゃくさま</rt></ruby>は<ruby>1時間<rt>いちじかん</rt></ruby><ruby>早く<rt>はやく</rt></ruby><ruby>着き<rt>つき</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Rooms open at 3 pm. A guest arrives one hour early. Which option fits?"
    ],
    [
     "<ruby>午後<rt>ごご</rt></ruby><ruby>2時<rt>にじ</rt></ruby>",
     "2 pm"
    ],
    [
     "<ruby>午後<rt>ごご</rt></ruby><ruby>3時<rt>さんじ</rt></ruby>",
     "3 pm"
    ],
    [
     "<ruby>午前<rt>ごぜん</rt></ruby><ruby>10時<rt>じゅうじ</rt></ruby>",
     "10 am"
    ],
    [
     "<ruby>入室<rt>にゅうしつ</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>預かれる<rt>あずかれる</rt></ruby>か<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Check luggage storage before check-in."
    ]
   ],
   [
    [
     "<ruby>案内<rt>あんない</rt></ruby>に「<ruby>入室<rt>にゅうしつ</rt></ruby>は<ruby>15時<rt>じゅうごじ</rt></ruby>から」とあります。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "The notice says room access begins at 15:00. Which option fits?"
    ],
    [
     "<ruby>午後<rt>ごご</rt></ruby><ruby>3時<rt>さんじ</rt></ruby>",
     "3 pm"
    ],
    [
     "<ruby>午前<rt>ごぜん</rt></ruby><ruby>10時<rt>じゅうじ</rt></ruby>",
     "10 am"
    ],
    [
     "<ruby>午後<rt>ごご</rt></ruby><ruby>2時<rt>にじ</rt></ruby>",
     "2 pm"
    ],
    [
     "<ruby>15時<rt>じゅうごじ</rt></ruby>は<ruby>午後<rt>ごご</rt></ruby><ruby>3時<rt>さんじ</rt></ruby>です。",
     "Subtract 12 for the afternoon hour."
    ]
   ],
   [
    [
     "「<ruby>髪<rt>かみ</rt></ruby>や<ruby>服<rt>ふく</rt></ruby>などを<ruby>相手<rt>あいて</rt></ruby>に<ruby>良い<rt>よい</rt></ruby><ruby>印象<rt>いんしょう</rt></ruby>を<ruby>与える<rt>あたえる</rt></ruby>ように<ruby>整える<rt>ととのえる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Keeping hair and clothing presentable”?"
    ],
    [
     "<ruby>身だしなみ<rt>みだしなみ</rt></ruby>",
     "Grooming"
    ],
    [
     "<ruby>姿勢<rt>しせい</rt></ruby>",
     "Posture"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>内容<rt>ないよう</rt></ruby>",
     "Booking details"
    ],
    [
     "<ruby>身だしなみ<rt>みだしなみ</rt></ruby>は「<ruby>髪<rt>かみ</rt></ruby>や<ruby>服<rt>ふく</rt></ruby>などを<ruby>相手<rt>あいて</rt></ruby>に<ruby>良い<rt>よい</rt></ruby><ruby>印象<rt>いんしょう</rt></ruby>を<ruby>与える<rt>あたえる</rt></ruby>ように<ruby>整える<rt>ととのえる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Grooming — Keeping hair and clothing presentable."
    ]
   ],
   [
    [
     "「<ruby>立っ<rt>たっ</rt></ruby>た<ruby>時<rt>とき</rt></ruby>や<ruby>座っ<rt>すわっ</rt></ruby>た<ruby>時<rt>とき</rt></ruby>の<ruby>体<rt>からだ</rt></ruby>の<ruby>構え<rt>かまえ</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “How you hold your body standing or sitting”?"
    ],
    [
     "<ruby>姿勢<rt>しせい</rt></ruby>",
     "Posture"
    ],
    [
     "<ruby>言葉<rt>ことば</rt></ruby><ruby>遣い<rt>つかい</rt></ruby>",
     "Choice of words"
    ],
    [
     "<ruby>有無<rt>うむ</rt></ruby>",
     "Presence or absence"
    ],
    [
     "<ruby>姿勢<rt>しせい</rt></ruby>は「<ruby>立っ<rt>たっ</rt></ruby>た<ruby>時<rt>とき</rt></ruby>や<ruby>座っ<rt>すわっ</rt></ruby>た<ruby>時<rt>とき</rt></ruby>の<ruby>体<rt>からだ</rt></ruby>の<ruby>構え<rt>かまえ</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Posture — How you hold your body standing or sitting."
    ]
   ],
   [
    [
     "「<ruby>話す<rt>はなす</rt></ruby><ruby>相手<rt>あいて</rt></ruby>に<ruby>合わせ<rt>あわせ</rt></ruby>た<ruby>表現<rt>ひょうげん</rt></ruby>の<ruby>選び<rt>えらび</rt></ruby><ruby>方<rt>かた</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Choosing expressions to suit the listener”?"
    ],
    [
     "<ruby>言葉<rt>ことば</rt></ruby><ruby>遣い<rt>つかい</rt></ruby>",
     "Choice of words"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>内容<rt>ないよう</rt></ruby>",
     "Booking details"
    ],
    [
     "<ruby>館内<rt>かんない</rt></ruby>",
     "Inside the building"
    ],
    [
     "<ruby>言葉<rt>ことば</rt></ruby><ruby>遣い<rt>つかい</rt></ruby>は「<ruby>話す<rt>はなす</rt></ruby><ruby>相手<rt>あいて</rt></ruby>に<ruby>合わせ<rt>あわせ</rt></ruby>た<ruby>表現<rt>ひょうげん</rt></ruby>の<ruby>選び<rt>えらび</rt></ruby><ruby>方<rt>かた</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Choice of words — Choosing expressions to suit the listener."
    ]
   ],
   [
    [
     "「<ruby>予約<rt>よやく</rt></ruby>した<ruby>日<rt>ひ</rt></ruby>、<ruby>人数<rt>にんずう</rt></ruby>、プランなどの<ruby>詳細<rt>しょうさい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Dates, party size and plan on a booking”?"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>内容<rt>ないよう</rt></ruby>",
     "Booking details"
    ],
    [
     "<ruby>有無<rt>うむ</rt></ruby>",
     "Presence or absence"
    ],
    [
     "<ruby>設備<rt>せつび</rt></ruby>",
     "Facilities"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>内容<rt>ないよう</rt></ruby>は「<ruby>予約<rt>よやく</rt></ruby>した<ruby>日<rt>ひ</rt></ruby>、<ruby>人数<rt>にんずう</rt></ruby>、プランなどの<ruby>詳細<rt>しょうさい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Booking details — Dates, party size and plan on a booking."
    ]
   ],
   [
    [
     "「あるか、ないかということ」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Whether something exists or not”?"
    ],
    [
     "<ruby>有無<rt>うむ</rt></ruby>",
     "Presence or absence"
    ],
    [
     "<ruby>館内<rt>かんない</rt></ruby>",
     "Inside the building"
    ],
    [
     "<ruby>非常口<rt>ひじょうぐち</rt></ruby>",
     "Emergency exit"
    ],
    [
     "<ruby>有無<rt>うむ</rt></ruby>は「あるか、ないかということ」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Presence or absence — Whether something exists or not."
    ]
   ],
   [
    [
     "「ホテルの<ruby>建物<rt>たてもの</rt></ruby>の<ruby>中<rt>なか</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The area within the hotel building”?"
    ],
    [
     "<ruby>館内<rt>かんない</rt></ruby>",
     "Inside the building"
    ],
    [
     "<ruby>設備<rt>せつび</rt></ruby>",
     "Facilities"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby><ruby>経路<rt>けいろ</rt></ruby>",
     "Evacuation route"
    ],
    [
     "<ruby>館内<rt>かんない</rt></ruby>は「ホテルの<ruby>建物<rt>たてもの</rt></ruby>の<ruby>中<rt>なか</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Inside the building — The area within the hotel building."
    ]
   ],
   [
    [
     "「<ruby>空調<rt>くうちょう</rt></ruby>やエレベーターなど<ruby>建物<rt>たてもの</rt></ruby>にあるもの」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Installed features such as air conditioning and elevators”?"
    ],
    [
     "<ruby>設備<rt>せつび</rt></ruby>",
     "Facilities"
    ],
    [
     "<ruby>非常口<rt>ひじょうぐち</rt></ruby>",
     "Emergency exit"
    ],
    [
     "<ruby>住所<rt>じゅうしょ</rt></ruby>",
     "Address"
    ],
    [
     "<ruby>設備<rt>せつび</rt></ruby>は「<ruby>空調<rt>くうちょう</rt></ruby>やエレベーターなど<ruby>建物<rt>たてもの</rt></ruby>にあるもの」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Facilities — Installed features such as air conditioning and elevators."
    ]
   ],
   [
    [
     "「<ruby>緊急時<rt>きんきゅうじ</rt></ruby>に<ruby>外<rt>そと</rt></ruby>へ<ruby>出る<rt>でる</rt></ruby>ための<ruby>出口<rt>でぐち</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The exit used to leave in an emergency”?"
    ],
    [
     "<ruby>非常口<rt>ひじょうぐち</rt></ruby>",
     "Emergency exit"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby><ruby>経路<rt>けいろ</rt></ruby>",
     "Evacuation route"
    ],
    [
     "<ruby>旅券番号<rt>りょけんばんごう</rt></ruby>",
     "Passport number"
    ],
    [
     "<ruby>非常口<rt>ひじょうぐち</rt></ruby>は「<ruby>緊急時<rt>きんきゅうじ</rt></ruby>に<ruby>外<rt>そと</rt></ruby>へ<ruby>出る<rt>でる</rt></ruby>ための<ruby>出口<rt>でぐち</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Emergency exit — The exit used to leave in an emergency."
    ]
   ],
   [
    [
     "「<ruby>今<rt>いま</rt></ruby>いる<ruby>所<rt>ところ</rt></ruby>から<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>場所<rt>ばしょ</rt></ruby>まで<ruby>逃げる<rt>にげる</rt></ruby><ruby>道<rt>みち</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The route from here to a place of safety”?"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby><ruby>経路<rt>けいろ</rt></ruby>",
     "Evacuation route"
    ],
    [
     "<ruby>住所<rt>じゅうしょ</rt></ruby>",
     "Address"
    ],
    [
     "<ruby>身だしなみ<rt>みだしなみ</rt></ruby>",
     "Grooming"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby><ruby>経路<rt>けいろ</rt></ruby>は「<ruby>今<rt>いま</rt></ruby>いる<ruby>所<rt>ところ</rt></ruby>から<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>場所<rt>ばしょ</rt></ruby>まで<ruby>逃げる<rt>にげる</rt></ruby><ruby>道<rt>みち</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Evacuation route — The route from here to a place of safety."
    ]
   ],
   [
    [
     "「ふだん<ruby>住ん<rt>すん</rt></ruby>でいる<ruby>場所<rt>ばしょ</rt></ruby>を<ruby>示す<rt>しめす</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Details showing where someone lives”?"
    ],
    [
     "<ruby>住所<rt>じゅうしょ</rt></ruby>",
     "Address"
    ],
    [
     "<ruby>旅券番号<rt>りょけんばんごう</rt></ruby>",
     "Passport number"
    ],
    [
     "<ruby>姿勢<rt>しせい</rt></ruby>",
     "Posture"
    ],
    [
     "<ruby>住所<rt>じゅうしょ</rt></ruby>は「ふだん<ruby>住ん<rt>すん</rt></ruby>でいる<ruby>場所<rt>ばしょ</rt></ruby>を<ruby>示す<rt>しめす</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Address — Details showing where someone lives."
    ]
   ],
   [
    [
     "「パスポートを<ruby>識別<rt>しきべつ</rt></ruby>するための<ruby>番号<rt>ばんごう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The identifying number printed on a passport”?"
    ],
    [
     "<ruby>旅券番号<rt>りょけんばんごう</rt></ruby>",
     "Passport number"
    ],
    [
     "<ruby>身だしなみ<rt>みだしなみ</rt></ruby>",
     "Grooming"
    ],
    [
     "<ruby>言葉<rt>ことば</rt></ruby><ruby>遣い<rt>つかい</rt></ruby>",
     "Choice of words"
    ],
    [
     "<ruby>旅券番号<rt>りょけんばんごう</rt></ruby>は「パスポートを<ruby>識別<rt>しきべつ</rt></ruby>するための<ruby>番号<rt>ばんごう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Passport number — The identifying number printed on a passport."
    ]
   ]
  ],
  "base": 6,
  "terms": 12
 },
 {
  "title": [
   "<ruby>館内<rt>かんない</rt></ruby>での<ruby>対応<rt>たいおう</rt></ruby>",
   "Guest assistance"
  ],
  "p": "15–19",
  "v": [
   [
    "<ruby>内線<rt>ないせん</rt></ruby>",
    "Internal phone"
   ],
   [
    "<ruby>滞在<rt>たいざい</rt></ruby>",
    "Stay"
   ],
   [
    "<ruby>依頼<rt>いらい</rt></ruby>",
    "Request"
   ],
   [
    "<ruby>客室<rt>きゃくしつ</rt></ruby>",
    "Guest room"
   ],
   [
    "<ruby>許可<rt>きょか</rt></ruby>",
    "Permission"
   ],
   [
    "<ruby>清掃<rt>せいそう</rt></ruby>",
    "Cleaning"
   ],
   [
    "<ruby>仲居<rt>なかい</rt></ruby>",
    "Ryokan attendant"
   ],
   [
    "<ruby>玄関<rt>げんかん</rt></ruby>",
    "Entrance"
   ],
   [
    "<ruby>観光<rt>かんこう</rt></ruby>",
    "Sightseeing"
   ],
   [
    "<ruby>復唱<rt>ふくしょう</rt></ruby>",
    "Repeating back"
   ]
  ],
  "q": [
   [
    [
     "<ruby>内線<rt>ないせん</rt></ruby>で「タオルをお<ruby>願い<rt>ねがい</rt></ruby>します」と<ruby>言わ<rt>いわ</rt></ruby>れました。<ruby>部屋<rt>へや</rt></ruby>をノックしても<ruby>返事<rt>へんじ</rt></ruby>がありません。どうしますか。",
     "A guest requests towels by phone. Nobody answers your knock. What do you do?"
    ],
    [
     "<ruby>入ら<rt>はいら</rt></ruby>ずにもう<ruby>一度<rt>いちど</rt></ruby><ruby>連絡<rt>れんらく</rt></ruby>する",
     "Stay outside and contact them again"
    ],
    [
     "<ruby>合鍵<rt>あいかぎ</rt></ruby>で<ruby>入る<rt>はいる</rt></ruby>",
     "Enter with a spare key"
    ],
    [
     "ドアを<ruby>開け<rt>あけ</rt></ruby>て<ruby>中<rt>なか</rt></ruby>を<ruby>見る<rt>みる</rt></ruby>",
     "Open the door and look in"
    ],
    [
     "ルームサービスでも、ノックや<ruby>呼び鈴<rt>よびりん</rt></ruby>の<ruby>後<rt>あと</rt></ruby>に<ruby>許可<rt>きょか</rt></ruby>を<ruby>得<rt>え</rt></ruby>てから<ruby>入り<rt>はいり</rt></ruby>ます。",
     "Even for room service, knock or ring and wait for permission to enter."
    ]
   ],
   [
    [
     "<ruby>内線<rt>ないせん</rt></ruby>の<ruby>声<rt>こえ</rt></ruby>が<ruby>小さく<rt>ちいさく</rt></ruby>、<ruby>部屋<rt>へや</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>が<ruby>分かり<rt>わかり</rt></ruby>ません。どうしますか。",
     "The caller is quiet and you missed the room number. What now?"
    ],
    [
     "ゆっくり<ruby>聞き直し<rt>ききなおし</rt></ruby>て<ruby>復唱<rt>ふくしょう</rt></ruby>する",
     "Ask again slowly and repeat it back"
    ],
    [
     "<ruby>前<rt>まえ</rt></ruby>の<ruby>電話<rt>でんわ</rt></ruby>と<ruby>同じ<rt>おなじ</rt></ruby>にする",
     "Use the previous caller’s number"
    ],
    [
     "すぐに<ruby>切る<rt>きる</rt></ruby>",
     "Hang up immediately"
    ],
    [
     "はっきり<ruby>話し<rt>はなし</rt></ruby>、<ruby>依頼<rt>いらい</rt></ruby>の<ruby>内容<rt>ないよう</rt></ruby>を<ruby>正確<rt>せいかく</rt></ruby>に<ruby>聞き取り<rt>ききとり</rt></ruby>ます。",
     "Speak clearly and confirm the request accurately."
    ]
   ],
   [
    [
     "<ruby>清掃<rt>せいそう</rt></ruby>とアメニティの<ruby>準備<rt>じゅんび</rt></ruby>は<ruby>主に<rt>おもに</rt></ruby><ruby>誰<rt>だれ</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>ですか。",
     "Who normally cleans and prepares amenities?"
    ],
    [
     "ハウスキーパー",
     "Housekeeper"
    ],
    [
     "ドアマン",
     "Doorman"
    ],
    [
     "ソムリエ",
     "Sommelier"
    ],
    [
     "ドアマンは<ruby>玄関<rt>げんかん</rt></ruby>でお<ruby>迎え<rt>むかえ</rt></ruby>やお<ruby>見送り<rt>みおくり</rt></ruby>をし、フロントへ<ruby>案内<rt>あんない</rt></ruby>します。",
     "The doorman welcomes and sees off guests and directs arrivals to reception."
    ]
   ],
   [
    [
     "<ruby>近く<rt>ちかく</rt></ruby>の<ruby>観光<rt>かんこう</rt></ruby><ruby>地<rt>ち</rt></ruby>の<ruby>案内<rt>あんない</rt></ruby>や<ruby>手配<rt>てはい</rt></ruby>を<ruby>専門<rt>せんもん</rt></ruby>に<ruby>行う<rt>おこなう</rt></ruby>のは<ruby>誰<rt>だれ</rt></ruby>ですか。",
     "Who specializes in local information and arrangements?"
    ],
    [
     "コンシェルジュ",
     "Concierge"
    ],
    [
     "<ruby>調理<rt>ちょうり</rt></ruby><ruby>師<rt>し</rt></ruby>",
     "Cook"
    ],
    [
     "<ruby>清掃<rt>せいそう</rt></ruby><ruby>員<rt>いん</rt></ruby>",
     "Cleaner"
    ],
    [
     "<ruby>小さな<rt>ちいさな</rt></ruby><ruby>施設<rt>しせつ</rt></ruby>ではフロントが<ruby>兼ね<rt>かね</rt></ruby>ます。<ruby>旅館<rt>りょかん</rt></ruby>の<ruby>仲居<rt>なかい</rt></ruby>は<ruby>部屋<rt>へや</rt></ruby>への<ruby>案内<rt>あんない</rt></ruby>や<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>提供<rt>ていきょう</rt></ruby>もします。",
     "Reception may cover this in small hotels. Ryokan attendants escort guests and serve meals."
    ]
   ],
   [
    [
     "<ruby>内線<rt>ないせん</rt></ruby>で「<ruby>氷<rt>こおり</rt></ruby>を<ruby>二つ<rt>ふたつ</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>にお<ruby>願い<rt>ねがい</rt></ruby>します」と<ruby>言わ<rt>いわ</rt></ruby>れました。<ruby>何を<rt>なにを</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>しますか。",
     "A caller asks for ice for two rooms. What do you confirm?"
    ],
    [
     "<ruby>両方<rt>りょうほう</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>と<ruby>量<rt>りょう</rt></ruby>",
     "Both room numbers and quantity"
    ],
    [
     "<ruby>一つ<rt>ひとつ</rt></ruby><ruby>目<rt>め</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>だけ",
     "Only the first room"
    ],
    [
     "<ruby>旅行<rt>りょこう</rt></ruby>の<ruby>目的<rt>もくてき</rt></ruby>",
     "Trip purpose"
    ],
    [
     "<ruby>依頼<rt>いらい</rt></ruby>をメモして<ruby>復唱<rt>ふくしょう</rt></ruby>し、<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>正しく<rt>ただしく</rt></ruby><ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "Note and repeat the request, then relay it accurately."
    ]
   ],
   [
    [
     "<ruby>食事<rt>しょくじ</rt></ruby><ruby>会場<rt>かいじょう</rt></ruby>で<ruby>料理<rt>りょうり</rt></ruby>を<ruby>出す<rt>だす</rt></ruby><ruby>担当<rt>たんとう</rt></ruby>はどれですか。",
     "Who serves food in the dining area?"
    ],
    [
     "レストランの<ruby>係<rt>かかり</rt></ruby>",
     "Restaurant staff"
    ],
    [
     "ドアマン",
     "Doorman"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>担当<rt>たんとう</rt></ruby>",
     "Reservations staff"
    ],
    [
     "<ruby>各<rt>かく</rt></ruby><ruby>部署<rt>ぶしょ</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>を<ruby>知る<rt>しる</rt></ruby>と、フロントで<ruby>正しく<rt>ただしく</rt></ruby><ruby>案内<rt>あんない</rt></ruby>できます。",
     "Knowing each team’s duties helps reception give accurate guidance."
    ]
   ],
   [
    [
     "「<ruby>部屋<rt>へや</rt></ruby>のシーツを<ruby>交換<rt>こうかん</rt></ruby>してください」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Please change my sheets. Which option fits?"
    ],
    [
     "ハウスキーパー",
     "Housekeeper"
    ],
    [
     "コンシェルジュ",
     "Concierge"
    ],
    [
     "ドアマン",
     "Doorman"
    ],
    [
     "<ruby>寝具<rt>しんぐ</rt></ruby>は<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>清掃<rt>せいそう</rt></ruby>の<ruby>担当<rt>たんとう</rt></ruby>です。",
     "Bedding falls under housekeeping."
    ]
   ],
   [
    [
     "「<ruby>近く<rt>ちかく</rt></ruby>の<ruby>劇場<rt>げきじょう</rt></ruby>の<ruby>席<rt>せき</rt></ruby>を<ruby>手配<rt>てはい</rt></ruby>したいです」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "I need help booking seats at a nearby theater. Which option fits?"
    ],
    [
     "コンシェルジュ",
     "Concierge"
    ],
    [
     "ドアマン",
     "Doorman"
    ],
    [
     "ハウスキーパー",
     "Housekeeper"
    ],
    [
     "<ruby>館外<rt>かんがい</rt></ruby>の<ruby>手配<rt>てはい</rt></ruby>を<ruby>手伝い<rt>てつだい</rt></ruby>ます。",
     "The concierge helps with outside arrangements."
    ]
   ],
   [
    [
     "<ruby>玄関<rt>げんかん</rt></ruby>に<ruby>車<rt>くるま</rt></ruby>が<ruby>着き<rt>つき</rt></ruby>ました。<ruby>車<rt>くるま</rt></ruby>のドアを<ruby>開け<rt>あけ</rt></ruby>てお<ruby>迎え<rt>むかえ</rt></ruby>します。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A car arrives at the entrance. Someone opens its door to welcome the guests. Which option fits?"
    ],
    [
     "ドアマン",
     "Doorman"
    ],
    [
     "ハウスキーパー",
     "Housekeeper"
    ],
    [
     "コンシェルジュ",
     "Concierge"
    ],
    [
     "<ruby>玄関<rt>げんかん</rt></ruby>で<ruby>出迎える<rt>でむかえる</rt></ruby><ruby>担当<rt>たんとう</rt></ruby>です。",
     "This role welcomes arrivals at the door."
    ]
   ],
   [
    [
     "「コーヒー<ruby>二つ<rt>ふたつ</rt></ruby>、<ruby>紅茶<rt>こうちゃ</rt></ruby><ruby>一つ<rt>ひとつ</rt></ruby>です」と<ruby>内線<rt>ないせん</rt></ruby>で<ruby>注文<rt>ちゅうもん</rt></ruby>を<ruby>受け<rt>うけ</rt></ruby>ました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You take a phone order for two coffees and one tea. Which option fits?"
    ],
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby>を<ruby>復唱<rt>ふくしょう</rt></ruby>する",
     "Repeat the order"
    ],
    [
     "<ruby>入室<rt>にゅうしつ</rt></ruby>の<ruby>許可<rt>きょか</rt></ruby>を<ruby>待つ<rt>まつ</rt></ruby>",
     "Wait for permission"
    ],
    [
     "<ruby>電話<rt>でんわ</rt></ruby>を<ruby>切る<rt>きる</rt></ruby>",
     "End the call"
    ],
    [
     "<ruby>種類<rt>しゅるい</rt></ruby>と<ruby>数<rt>かず</rt></ruby>を<ruby>声<rt>こえ</rt></ruby>に<ruby>出し<rt>だし</rt></ruby>て<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Read back the items and quantities."
    ]
   ],
   [
    [
     "<ruby>飲み物<rt>のみもの</rt></ruby>を<ruby>届け<rt>とどけ</rt></ruby>、<ruby>呼び鈴<rt>よびりん</rt></ruby>を<ruby>鳴らし<rt>ならし</rt></ruby>たところです。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You have just rung the doorbell with the drinks. Which option fits?"
    ],
    [
     "<ruby>入室<rt>にゅうしつ</rt></ruby>の<ruby>許可<rt>きょか</rt></ruby>を<ruby>待つ<rt>まつ</rt></ruby>",
     "Wait for permission"
    ],
    [
     "<ruby>電話<rt>でんわ</rt></ruby>を<ruby>切る<rt>きる</rt></ruby>",
     "End the call"
    ],
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby>を<ruby>復唱<rt>ふくしょう</rt></ruby>する",
     "Repeat the order"
    ],
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby>だけでは<ruby>入れ<rt>いれ</rt></ruby>ません。",
     "An order alone does not authorize entry."
    ]
   ],
   [
    [
     "<ruby>用件<rt>ようけん</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>し、あいさつの<ruby>後<rt>あと</rt></ruby>で<ruby>相手<rt>あいて</rt></ruby>が<ruby>受話器<rt>じゅわき</rt></ruby>を<ruby>置き<rt>おき</rt></ruby>ました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "The request is confirmed and the caller has hung up after saying goodbye. Which option fits?"
    ],
    [
     "<ruby>電話<rt>でんわ</rt></ruby>を<ruby>切る<rt>きる</rt></ruby>",
     "End the call"
    ],
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby>を<ruby>復唱<rt>ふくしょう</rt></ruby>する",
     "Repeat the order"
    ],
    [
     "<ruby>入室<rt>にゅうしつ</rt></ruby>の<ruby>許可<rt>きょか</rt></ruby>を<ruby>待つ<rt>まつ</rt></ruby>",
     "Wait for permission"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>が<ruby>切っ<rt>きっ</rt></ruby>た<ruby>後<rt>あと</rt></ruby>に<ruby>静か<rt>しずか</rt></ruby>に<ruby>置き<rt>おき</rt></ruby>ます。",
     "Replace the handset quietly after the guest."
    ]
   ],
   [
    [
     "「<ruby>館内<rt>かんない</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>とフロントをつなぐ<ruby>電話<rt>でんわ</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The telephone link between a guest room and reception”?"
    ],
    [
     "<ruby>内線<rt>ないせん</rt></ruby>",
     "Internal phone"
    ],
    [
     "<ruby>滞在<rt>たいざい</rt></ruby>",
     "Stay"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby>",
     "Guest room"
    ],
    [
     "<ruby>内線<rt>ないせん</rt></ruby>は「<ruby>館内<rt>かんない</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>とフロントをつなぐ<ruby>電話<rt>でんわ</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Internal phone — The telephone link between a guest room and reception."
    ]
   ],
   [
    [
     "「ある<ruby>場所<rt>ばしょ</rt></ruby>でしばらく<ruby>過ごす<rt>すごす</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Spending time at a particular place”?"
    ],
    [
     "<ruby>滞在<rt>たいざい</rt></ruby>",
     "Stay"
    ],
    [
     "<ruby>依頼<rt>いらい</rt></ruby>",
     "Request"
    ],
    [
     "<ruby>許可<rt>きょか</rt></ruby>",
     "Permission"
    ],
    [
     "<ruby>滞在<rt>たいざい</rt></ruby>は「ある<ruby>場所<rt>ばしょ</rt></ruby>でしばらく<ruby>過ごす<rt>すごす</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Stay — Spending time at a particular place."
    ]
   ],
   [
    [
     "「<ruby>何か<rt>なにか</rt></ruby>をしてほしいと<ruby>頼む<rt>たのむ</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Asking someone to do something”?"
    ],
    [
     "<ruby>依頼<rt>いらい</rt></ruby>",
     "Request"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby>",
     "Guest room"
    ],
    [
     "<ruby>清掃<rt>せいそう</rt></ruby>",
     "Cleaning"
    ],
    [
     "<ruby>依頼<rt>いらい</rt></ruby>は「<ruby>何か<rt>なにか</rt></ruby>をしてほしいと<ruby>頼む<rt>たのむ</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Request — Asking someone to do something."
    ]
   ],
   [
    [
     "「<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>泊まる<rt>とまる</rt></ruby>ために<ruby>使う<rt>つかう</rt></ruby><ruby>部屋<rt>へや</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The room where guests sleep”?"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby>",
     "Guest room"
    ],
    [
     "<ruby>許可<rt>きょか</rt></ruby>",
     "Permission"
    ],
    [
     "<ruby>仲居<rt>なかい</rt></ruby>",
     "Ryokan attendant"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby>は「<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>泊まる<rt>とまる</rt></ruby>ために<ruby>使う<rt>つかう</rt></ruby><ruby>部屋<rt>へや</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Guest room — The room where guests sleep."
    ]
   ],
   [
    [
     "「「<ruby>入っ<rt>はいっ</rt></ruby>てもいいです」と<ruby>認める<rt>みとめる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Giving someone the go-ahead to enter”?"
    ],
    [
     "<ruby>許可<rt>きょか</rt></ruby>",
     "Permission"
    ],
    [
     "<ruby>清掃<rt>せいそう</rt></ruby>",
     "Cleaning"
    ],
    [
     "<ruby>玄関<rt>げんかん</rt></ruby>",
     "Entrance"
    ],
    [
     "<ruby>許可<rt>きょか</rt></ruby>は「「<ruby>入っ<rt>はいっ</rt></ruby>てもいいです」と<ruby>認める<rt>みとめる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Permission — Giving someone the go-ahead to enter."
    ]
   ],
   [
    [
     "「ほこりや<ruby>汚れ<rt>よごれ</rt></ruby>を<ruby>取り除く<rt>とりのぞく</rt></ruby><ruby>仕事<rt>しごと</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Work that removes dust and dirt”?"
    ],
    [
     "<ruby>清掃<rt>せいそう</rt></ruby>",
     "Cleaning"
    ],
    [
     "<ruby>仲居<rt>なかい</rt></ruby>",
     "Ryokan attendant"
    ],
    [
     "<ruby>観光<rt>かんこう</rt></ruby>",
     "Sightseeing"
    ],
    [
     "<ruby>清掃<rt>せいそう</rt></ruby>は「ほこりや<ruby>汚れ<rt>よごれ</rt></ruby>を<ruby>取り除く<rt>とりのぞく</rt></ruby><ruby>仕事<rt>しごと</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Cleaning — Work that removes dust and dirt."
    ]
   ],
   [
    [
     "「<ruby>旅館<rt>りょかん</rt></ruby>で<ruby>部屋<rt>へや</rt></ruby>への<ruby>案内<rt>あんない</rt></ruby>や<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>世話<rt>せわ</rt></ruby>をする<ruby>人<rt>ひと</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Staff at a Japanese inn who escort guests and serve meals”?"
    ],
    [
     "<ruby>仲居<rt>なかい</rt></ruby>",
     "Ryokan attendant"
    ],
    [
     "<ruby>玄関<rt>げんかん</rt></ruby>",
     "Entrance"
    ],
    [
     "<ruby>復唱<rt>ふくしょう</rt></ruby>",
     "Repeating back"
    ],
    [
     "<ruby>仲居<rt>なかい</rt></ruby>は「<ruby>旅館<rt>りょかん</rt></ruby>で<ruby>部屋<rt>へや</rt></ruby>への<ruby>案内<rt>あんない</rt></ruby>や<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>世話<rt>せわ</rt></ruby>をする<ruby>人<rt>ひと</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Ryokan attendant — Staff at a Japanese inn who escort guests and serve meals."
    ]
   ],
   [
    [
     "「<ruby>建物<rt>たてもの</rt></ruby>の<ruby>正面<rt>しょうめん</rt></ruby>にある<ruby>出入り口<rt>でいりぐち</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The main entrance to a building”?"
    ],
    [
     "<ruby>玄関<rt>げんかん</rt></ruby>",
     "Entrance"
    ],
    [
     "<ruby>観光<rt>かんこう</rt></ruby>",
     "Sightseeing"
    ],
    [
     "<ruby>内線<rt>ないせん</rt></ruby>",
     "Internal phone"
    ],
    [
     "<ruby>玄関<rt>げんかん</rt></ruby>は「<ruby>建物<rt>たてもの</rt></ruby>の<ruby>正面<rt>しょうめん</rt></ruby>にある<ruby>出入り口<rt>でいりぐち</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Entrance — The main entrance to a building."
    ]
   ],
   [
    [
     "「<ruby>名所<rt>めいしょ</rt></ruby>を<ruby>訪れ<rt>おとずれ</rt></ruby>、<ruby>景色<rt>けしき</rt></ruby>などを<ruby>楽しむ<rt>たのしむ</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Visiting famous places and enjoying the scenery”?"
    ],
    [
     "<ruby>観光<rt>かんこう</rt></ruby>",
     "Sightseeing"
    ],
    [
     "<ruby>復唱<rt>ふくしょう</rt></ruby>",
     "Repeating back"
    ],
    [
     "<ruby>滞在<rt>たいざい</rt></ruby>",
     "Stay"
    ],
    [
     "<ruby>観光<rt>かんこう</rt></ruby>は「<ruby>名所<rt>めいしょ</rt></ruby>を<ruby>訪れ<rt>おとずれ</rt></ruby>、<ruby>景色<rt>けしき</rt></ruby>などを<ruby>楽しむ<rt>たのしむ</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Sightseeing — Visiting famous places and enjoying the scenery."
    ]
   ],
   [
    [
     "「<ruby>聞い<rt>きい</rt></ruby>た<ruby>注文<rt>ちゅうもん</rt></ruby>を<ruby>声<rt>こえ</rt></ruby>に<ruby>出し<rt>だし</rt></ruby>てもう<ruby>一度<rt>いちど</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>すること」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Reading the order back to check what you heard”?"
    ],
    [
     "<ruby>復唱<rt>ふくしょう</rt></ruby>",
     "Repeating back"
    ],
    [
     "<ruby>内線<rt>ないせん</rt></ruby>",
     "Internal phone"
    ],
    [
     "<ruby>依頼<rt>いらい</rt></ruby>",
     "Request"
    ],
    [
     "<ruby>復唱<rt>ふくしょう</rt></ruby>は「<ruby>聞い<rt>きい</rt></ruby>た<ruby>注文<rt>ちゅうもん</rt></ruby>を<ruby>声<rt>こえ</rt></ruby>に<ruby>出し<rt>だし</rt></ruby>てもう<ruby>一度<rt>いちど</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>すること」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Repeating back — Reading the order back to check what you heard."
    ]
   ]
  ],
  "base": 6,
  "terms": 12
 },
 {
  "title": [
   "チェックアウトと<ruby>会計<rt>かいけい</rt></ruby>",
   "Checkout & billing"
  ],
  "p": "20–21",
  "v": [
   [
    "<ruby>会計<rt>かいけい</rt></ruby>",
    "Billing"
   ],
   [
    "<ruby>館内利用<rt>かんないりよう</rt></ruby>",
    "In-house extras"
   ],
   [
    "<ruby>飲料<rt>いんりょう</rt></ruby>",
    "Beverage"
   ],
   [
    "<ruby>請求<rt>せいきゅう</rt></ruby><ruby>明細<rt>めいさい</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
    "Itemized bill"
   ],
   [
    "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
    "Receipt"
   ],
   [
    "<ruby>支払い<rt>しはらい</rt></ruby>",
    "Payment"
   ],
   [
    "<ruby>現金<rt>げんきん</rt></ruby>",
    "Cash"
   ],
   [
    "<ruby>税込<rt>ぜいこみ</rt></ruby>",
    "Tax included"
   ]
  ],
  "q": [
   [
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>は<ruby>税込<rt>ぜいこみ</rt></ruby>9000<ruby>円<rt>えん</rt></ruby>です。<ruby>別<rt>べつ</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>の<ruby>飲料<rt>いんりょう</rt></ruby>は500<ruby>円<rt>えん</rt></ruby>、マッサージは3000<ruby>円<rt>えん</rt></ruby>です。<ruby>他<rt>ほか</rt></ruby>に<ruby>料金<rt>りょうきん</rt></ruby>はありません。<ruby>合計<rt>ごうけい</rt></ruby>はいくらですか。",
     "The room is ¥9,000 including tax. Drinks cost ¥500 and a massage ¥3,000 extra. No other fees apply. What is the total?"
    ],
    [
     "12500<ruby>円<rt>えん</rt></ruby>",
     "¥12,500"
    ],
    [
     "9500<ruby>円<rt>えん</rt></ruby>",
     "¥9,500"
    ],
    [
     "12000<ruby>円<rt>えん</rt></ruby>",
     "¥12,000"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>にプラン<ruby>外<rt>がい</rt></ruby>の<ruby>館内利用<rt>かんないりよう</rt></ruby>を<ruby>足し<rt>たし</rt></ruby>ます。<ruby>飲料<rt>いんりょう</rt></ruby>も<ruby>忘れ<rt>わすれ</rt></ruby>ないようにします。",
     "Add all extras outside the plan, including drinks."
    ]
   ],
   [
    [
     "<ruby>朝食<rt>ちょうしょく</rt></ruby><ruby>付き<rt>つき</rt></ruby>のプランです。<ruby>朝食<rt>ちょうしょく</rt></ruby><ruby>代<rt>だい</rt></ruby>はどうしますか。",
     "The plan includes breakfast. How do you bill it?"
    ],
    [
     "<ruby>二重<rt>にじゅう</rt></ruby>に<ruby>請求<rt>せいきゅう</rt></ruby>しない",
     "Avoid charging twice"
    ],
    [
     "<ruby>必ず<rt>かならず</rt></ruby><ruby>別<rt>べつ</rt></ruby>に<ruby>請求<rt>せいきゅう</rt></ruby>する",
     "Always charge separately"
    ],
    [
     "<ruby>料金<rt>りょうきん</rt></ruby>を<ruby>自分<rt>じぶん</rt></ruby>で<ruby>決める<rt>きめる</rt></ruby>",
     "Choose a price yourself"
    ],
    [
     "プランの<ruby>内容<rt>ないよう</rt></ruby>と<ruby>追加<rt>ついか</rt></ruby>の<ruby>利用<rt>りよう</rt></ruby>を<ruby>お客様<rt>おきゃくさま</rt></ruby>と<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Check what was included and any extras with the guest."
    ]
   ],
   [
    [
     "<ruby>支払い<rt>しはらい</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>料金<rt>りょうきん</rt></ruby>の<ruby>内訳<rt>うちわけ</rt></ruby>を<ruby>見せ<rt>みせ</rt></ruby>ます。<ruby>何を<rt>なにを</rt></ruby><ruby>使い<rt>つかい</rt></ruby>ますか。",
     "Which document shows the breakdown before payment?"
    ],
    [
     "<ruby>請求<rt>せいきゅう</rt></ruby><ruby>明細<rt>めいさい</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Itemized bill"
    ],
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Receipt"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>表<rt>ひょう</rt></ruby>",
     "Booking sheet"
    ],
    [
     "<ruby>明細<rt>めいさい</rt></ruby>を<ruby>見せ<rt>みせ</rt></ruby>、<ruby>金額<rt>きんがく</rt></ruby>と<ruby>支払い<rt>しはらい</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。<ruby>支払い<rt>しはらい</rt></ruby>の<ruby>後<rt>あと</rt></ruby>に<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>を<ruby>渡し<rt>わたし</rt></ruby>ます。",
     "Show charges, check amount and payment method, then issue a receipt after payment."
    ]
   ],
   [
    [
     "<ruby>日本<rt>にほん</rt></ruby>の<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>施設<rt>しせつ</rt></ruby>でサービス<ruby>料<rt>りょう</rt></ruby>について<ruby>正しい<rt>ただしい</rt></ruby><ruby>説明<rt>せつめい</rt></ruby>はどれですか。",
     "Which statement describes service charges in Japan?"
    ],
    [
     "<ruby>料金<rt>りょうきん</rt></ruby>に<ruby>含む<rt>ふくむ</rt></ruby><ruby>場合<rt>ばあい</rt></ruby>と<ruby>別<rt>べつ</rt></ruby>の<ruby>場合<rt>ばあい</rt></ruby>がある",
     "They may be included or separate"
    ],
    [
     "<ruby>必ず<rt>かならず</rt></ruby>チップで<ruby>払う<rt>はらう</rt></ruby>",
     "Always paid as tips"
    ],
    [
     "<ruby>現金<rt>げんきん</rt></ruby>なら<ruby>不要<rt>ふよう</rt></ruby>",
     "Cash payments are exempt"
    ],
    [
     "<ruby>通常<rt>つうじょう</rt></ruby>チップの<ruby>習慣<rt>しゅうかん</rt></ruby>はありません。サービス<ruby>料<rt>りょう</rt></ruby>は<ruby>施設<rt>しせつ</rt></ruby>の<ruby>料金<rt>りょうきん</rt></ruby><ruby>表示<rt>ひょうじ</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Tipping is not customary. Check the property’s stated service fee."
    ]
   ],
   [
    [
     "「この<ruby>飲料<rt>いんりょう</rt></ruby>は<ruby>注文<rt>ちゅうもん</rt></ruby>していません」と<ruby>言わ<rt>いわ</rt></ruby>れました。どうしますか。",
     "A guest disputes a drink charge. What do you do?"
    ],
    [
     "<ruby>支払い<rt>しはらい</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>伝票<rt>でんぴょう</rt></ruby>を<ruby>調べる<rt>しらべる</rt></ruby>",
     "Check the order slip before taking payment"
    ],
    [
     "そのまま<ruby>請求<rt>せいきゅう</rt></ruby>する",
     "Bill it anyway"
    ],
    [
     "<ruby>他<rt>ほか</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>に<ruby>付ける<rt>つける</rt></ruby>",
     "Charge another room"
    ],
    [
     "<ruby>利用<rt>りよう</rt></ruby><ruby>記録<rt>きろく</rt></ruby>と<ruby>明細<rt>めいさい</rt></ruby>を<ruby>比べ<rt>くらべ</rt></ruby>、<ruby>間違い<rt>まちがい</rt></ruby>があれば<ruby>直し<rt>なおし</rt></ruby>ます。",
     "Compare records with the bill and correct any error."
    ]
   ],
   [
    [
     "<ruby>合計<rt>ごうけい</rt></ruby>7600<ruby>円<rt>えん</rt></ruby>です。<ruby>一万円札<rt>いちまんえんさつ</rt></ruby>を<ruby>受け取り<rt>うけとり</rt></ruby>ました。お<ruby>釣り<rt>つり</rt></ruby>はいくらですか。",
     "The bill is ¥7,600. You receive ¥10,000. What is the change?"
    ],
    [
     "2400<ruby>円<rt>えん</rt></ruby>",
     "¥2,400"
    ],
    [
     "3400<ruby>円<rt>えん</rt></ruby>",
     "¥3,400"
    ],
    [
     "2600<ruby>円<rt>えん</rt></ruby>",
     "¥2,600"
    ],
    [
     "<ruby>受け取っ<rt>うけとっ</rt></ruby>た<ruby>金額<rt>きんがく</rt></ruby>から<ruby>請求<rt>せいきゅう</rt></ruby><ruby>額<rt>がく</rt></ruby>を<ruby>引き<rt>ひき</rt></ruby>ます。",
     "Subtract the bill from the amount received."
    ]
   ],
   [
    [
     "<ruby>朝食<rt>ちょうしょく</rt></ruby><ruby>込み<rt>こみ</rt></ruby>で8000<ruby>円<rt>えん</rt></ruby>。<ruby>朝食<rt>ちょうしょく</rt></ruby>の<ruby>通常<rt>つうじょう</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>は800<ruby>円<rt>えん</rt></ruby>。<ruby>他<rt>ほか</rt></ruby>の<ruby>利用<rt>りよう</rt></ruby>はありません。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Breakfast normally costs ¥800 but is included in the ¥8,000 rate. No extras. Which option fits?"
    ],
    [
     "8000<ruby>円<rt>えん</rt></ruby>",
     "¥8,000"
    ],
    [
     "8800<ruby>円<rt>えん</rt></ruby>",
     "¥8,800"
    ],
    [
     "9600<ruby>円<rt>えん</rt></ruby>",
     "¥9,600"
    ],
    [
     "<ruby>朝食<rt>ちょうしょく</rt></ruby>をもう<ruby>一度<rt>いちど</rt></ruby><ruby>足し<rt>たし</rt></ruby>ません。",
     "Do not add breakfast twice."
    ]
   ],
   [
    [
     "<ruby>室料<rt>しつりょう</rt></ruby>8000<ruby>円<rt>えん</rt></ruby>にサービス<ruby>料<rt>りょう</rt></ruby>10％だけを<ruby>足し<rt>たし</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Add only a 10% service charge to ¥8,000. Which option fits?"
    ],
    [
     "8800<ruby>円<rt>えん</rt></ruby>",
     "¥8,800"
    ],
    [
     "9600<ruby>円<rt>えん</rt></ruby>",
     "¥9,600"
    ],
    [
     "8000<ruby>円<rt>えん</rt></ruby>",
     "¥8,000"
    ],
    [
     "8000<ruby>円<rt>えん</rt></ruby>の10％は800<ruby>円<rt>えん</rt></ruby>です。",
     "Ten percent is ¥800."
    ]
   ],
   [
    [
     "<ruby>室料<rt>しつりょう</rt></ruby>8000<ruby>円<rt>えん</rt></ruby>と<ruby>別<rt>べつ</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>の<ruby>朝食<rt>ちょうしょく</rt></ruby>800<ruby>円<rt>えん</rt></ruby>を<ruby>二人<rt>ふたり</rt></ruby><ruby>分<rt>ぶん</rt></ruby>。<ruby>合計<rt>ごうけい</rt></ruby>は？",
     "Room ¥8,000 plus two breakfasts at ¥800 each. Total?"
    ],
    [
     "9600<ruby>円<rt>えん</rt></ruby>",
     "¥9,600"
    ],
    [
     "8000<ruby>円<rt>えん</rt></ruby>",
     "¥8,000"
    ],
    [
     "8800<ruby>円<rt>えん</rt></ruby>",
     "¥8,800"
    ],
    [
     "800<ruby>円<rt>えん</rt></ruby>を<ruby>二人<rt>ふたり</rt></ruby><ruby>分<rt>ぶん</rt></ruby><ruby>足し<rt>たし</rt></ruby>ます。",
     "Add ¥1,600 for both meals."
    ]
   ],
   [
    [
     "「<ruby>払う<rt>はらう</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>一つ<rt>ひとつ</rt></ruby>ずつ<ruby>料金<rt>りょうきん</rt></ruby>を<ruby>見<rt>み</rt></ruby>たいです」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Before I pay, may I see every charge?"
    ],
    [
     "<ruby>請求<rt>せいきゅう</rt></ruby><ruby>明細<rt>めいさい</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Itemized bill"
    ],
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Receipt"
    ],
    [
     "お<ruby>釣り<rt>つり</rt></ruby>",
     "Change"
    ],
    [
     "<ruby>項目<rt>こうもく</rt></ruby>ごとの<ruby>金額<rt>きんがく</rt></ruby>を<ruby>示し<rt>しめし</rt></ruby>ます。",
     "Show an itemized breakdown."
    ]
   ],
   [
    [
     "「<ruby>支払い<rt>しはらい</rt></ruby>が<ruby>終わっ<rt>おわっ</rt></ruby>た<ruby>証明<rt>しょうめい</rt></ruby>を<ruby>会社<rt>かいしゃ</rt></ruby>に<ruby>出し<rt>だし</rt></ruby>ます」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "My employer needs proof I paid. Which option fits?"
    ],
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Receipt"
    ],
    [
     "お<ruby>釣り<rt>つり</rt></ruby>",
     "Change"
    ],
    [
     "<ruby>請求<rt>せいきゅう</rt></ruby><ruby>明細<rt>めいさい</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Itemized bill"
    ],
    [
     "<ruby>支払い<rt>しはらい</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>して<ruby>発行<rt>はっこう</rt></ruby>します。",
     "Issue it once payment is confirmed."
    ]
   ],
   [
    [
     "「9000<ruby>円<rt>えん</rt></ruby>の<ruby>会計<rt>かいけい</rt></ruby>に<ruby>一万円<rt>いちまんえん</rt></ruby>を<ruby>出し<rt>だし</rt></ruby>ました。<ruby>差額<rt>さがく</rt></ruby>をください」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "I paid ¥10,000 on a ¥9,000 bill. Please return the difference. Which option fits?"
    ],
    [
     "お<ruby>釣り<rt>つり</rt></ruby>",
     "Change"
    ],
    [
     "<ruby>請求<rt>せいきゅう</rt></ruby><ruby>明細<rt>めいさい</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Itemized bill"
    ],
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Receipt"
    ],
    [
     "1000<ruby>円<rt>えん</rt></ruby>を<ruby>返し<rt>かえし</rt></ruby>ます。",
     "Return ¥1,000."
    ]
   ],
   [
    [
     "<ruby>早朝<rt>そうちょう</rt></ruby>のバスに<ruby>間に合う<rt>まにあう</rt></ruby>ように、<ruby>前<rt>まえ</rt></ruby>の<ruby>晩<rt>ばん</rt></ruby>にできる<ruby>会計<rt>かいけい</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>は？",
     "A guest has an early bus. What billing preparation can you do the night before?"
    ],
    [
     "<ruby>先に<rt>さきに</rt></ruby><ruby>明細<rt>めいさい</rt></ruby>を<ruby>準備<rt>じゅんび</rt></ruby>する",
     "Prepare the bill in advance"
    ],
    [
     "カードの<ruby>利用<rt>りよう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>する",
     "Check card acceptance"
    ],
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>を<ruby>渡さ<rt>わたさ</rt></ruby>ない",
     "Do not hand over a receipt"
    ],
    [
     "<ruby>朝<rt>あさ</rt></ruby>に<ruby>追加<rt>ついか</rt></ruby><ruby>利用<rt>りよう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>し、<ruby>正確<rt>せいかく</rt></ruby>で<ruby>早い<rt>はやい</rt></ruby><ruby>精算<rt>せいさん</rt></ruby>をします。",
     "Check any later extras in the morning for fast, accurate billing."
    ]
   ],
   [
    [
     "「このカードで<ruby>払え<rt>はらえ</rt></ruby>ますか」と<ruby>聞か<rt>きか</rt></ruby>れ、<ruby>対応<rt>たいおう</rt></ruby>する<ruby>種類<rt>しゅるい</rt></ruby>が<ruby>分かり<rt>わかり</rt></ruby>ません。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A guest asks about a card brand and you are unsure it is supported. Which option fits?"
    ],
    [
     "カードの<ruby>利用<rt>りよう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>する",
     "Check card acceptance"
    ],
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>を<ruby>渡さ<rt>わたさ</rt></ruby>ない",
     "Do not hand over a receipt"
    ],
    [
     "<ruby>先に<rt>さきに</rt></ruby><ruby>明細<rt>めいさい</rt></ruby>を<ruby>準備<rt>じゅんび</rt></ruby>する",
     "Prepare the bill in advance"
    ],
    [
     "<ruby>施設<rt>しせつ</rt></ruby>で<ruby>使える<rt>つかえる</rt></ruby><ruby>支払い<rt>しはらい</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>を<ruby>調べ<rt>しらべ</rt></ruby>ます。",
     "Verify supported payment methods."
    ]
   ],
   [
    [
     "<ruby>支払い<rt>しはらい</rt></ruby><ruby>後<rt>あと</rt></ruby>に<ruby>お客様<rt>おきゃくさま</rt></ruby>が「<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>は<ruby>要り<rt>いり</rt></ruby>ません」とはっきり<ruby>言い<rt>いい</rt></ruby>ました。<ruby>教科<rt>きょうか</rt></ruby><ruby>書<rt>しょ</rt></ruby>の<ruby>対応<rt>たいおう</rt></ruby>は？",
     "After paying, a guest explicitly declines a receipt. What does the book advise?"
    ],
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>を<ruby>渡さ<rt>わたさ</rt></ruby>ない",
     "Do not hand over a receipt"
    ],
    [
     "<ruby>先に<rt>さきに</rt></ruby><ruby>明細<rt>めいさい</rt></ruby>を<ruby>準備<rt>じゅんび</rt></ruby>する",
     "Prepare the bill in advance"
    ],
    [
     "カードの<ruby>利用<rt>りよう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>する",
     "Check card acceptance"
    ],
    [
     "<ruby>不要<rt>ふよう</rt></ruby>と<ruby>伝え<rt>つたえ</rt></ruby>られた<ruby>時<rt>とき</rt></ruby>は<ruby>無理<rt>むり</rt></ruby>に<ruby>渡し<rt>わたし</rt></ruby>ません。",
     "Respect the explicit request."
    ]
   ],
   [
    [
     "「<ruby>利用<rt>りよう</rt></ruby>した<ruby>料金<rt>りょうきん</rt></ruby>を<ruby>計算<rt>けいさん</rt></ruby>して<ruby>支払い<rt>しはらい</rt></ruby>をすること」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Calculating charges and settling the bill”?"
    ],
    [
     "<ruby>会計<rt>かいけい</rt></ruby>",
     "Billing"
    ],
    [
     "<ruby>館内利用<rt>かんないりよう</rt></ruby>",
     "In-house extras"
    ],
    [
     "<ruby>請求<rt>せいきゅう</rt></ruby><ruby>明細<rt>めいさい</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Itemized bill"
    ],
    [
     "<ruby>会計<rt>かいけい</rt></ruby>は「<ruby>利用<rt>りよう</rt></ruby>した<ruby>料金<rt>りょうきん</rt></ruby>を<ruby>計算<rt>けいさん</rt></ruby>して<ruby>支払い<rt>しはらい</rt></ruby>をすること」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Billing — Calculating charges and settling the bill."
    ]
   ],
   [
    [
     "「プラン<ruby>外<rt>がい</rt></ruby>で<ruby>利用<rt>りよう</rt></ruby>した<ruby>飲み物<rt>のみもの</rt></ruby>やマッサージなど」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Drinks or massages charged outside the plan”?"
    ],
    [
     "<ruby>館内利用<rt>かんないりよう</rt></ruby>",
     "In-house extras"
    ],
    [
     "<ruby>飲料<rt>いんりょう</rt></ruby>",
     "Beverage"
    ],
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Receipt"
    ],
    [
     "<ruby>館内利用<rt>かんないりよう</rt></ruby>は「プラン<ruby>外<rt>がい</rt></ruby>で<ruby>利用<rt>りよう</rt></ruby>した<ruby>飲み物<rt>のみもの</rt></ruby>やマッサージなど」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "In-house extras — Drinks or massages charged outside the plan."
    ]
   ],
   [
    [
     "「<ruby>水<rt>みず</rt></ruby>やジュースなどの<ruby>飲み物<rt>のみもの</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Products such as water or juice”?"
    ],
    [
     "<ruby>飲料<rt>いんりょう</rt></ruby>",
     "Beverage"
    ],
    [
     "<ruby>請求<rt>せいきゅう</rt></ruby><ruby>明細<rt>めいさい</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Itemized bill"
    ],
    [
     "<ruby>支払い<rt>しはらい</rt></ruby>",
     "Payment"
    ],
    [
     "<ruby>飲料<rt>いんりょう</rt></ruby>は「<ruby>水<rt>みず</rt></ruby>やジュースなどの<ruby>飲み物<rt>のみもの</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Beverage — Products such as water or juice."
    ]
   ],
   [
    [
     "「<ruby>払う<rt>はらう</rt></ruby><ruby>金額<rt>きんがく</rt></ruby>を<ruby>項目<rt>こうもく</rt></ruby>ごとに<ruby>書い<rt>かい</rt></ruby>た<ruby>書類<rt>しょるい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A document listing each amount due”?"
    ],
    [
     "<ruby>請求<rt>せいきゅう</rt></ruby><ruby>明細<rt>めいさい</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Itemized bill"
    ],
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Receipt"
    ],
    [
     "<ruby>現金<rt>げんきん</rt></ruby>",
     "Cash"
    ],
    [
     "<ruby>請求<rt>せいきゅう</rt></ruby><ruby>明細<rt>めいさい</rt></ruby><ruby>書<rt>しょ</rt></ruby>は「<ruby>払う<rt>はらう</rt></ruby><ruby>金額<rt>きんがく</rt></ruby>を<ruby>項目<rt>こうもく</rt></ruby>ごとに<ruby>書い<rt>かい</rt></ruby>た<ruby>書類<rt>しょるい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Itemized bill — A document listing each amount due."
    ]
   ],
   [
    [
     "「<ruby>代金<rt>だいきん</rt></ruby>を<ruby>受け取っ<rt>うけとっ</rt></ruby>たことを<ruby>証明<rt>しょうめい</rt></ruby>する<ruby>書類<rt>しょるい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Written proof that money was received”?"
    ],
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>",
     "Receipt"
    ],
    [
     "<ruby>支払い<rt>しはらい</rt></ruby>",
     "Payment"
    ],
    [
     "<ruby>税込<rt>ぜいこみ</rt></ruby>",
     "Tax included"
    ],
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>は「<ruby>代金<rt>だいきん</rt></ruby>を<ruby>受け取っ<rt>うけとっ</rt></ruby>たことを<ruby>証明<rt>しょうめい</rt></ruby>する<ruby>書類<rt>しょるい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Receipt — Written proof that money was received."
    ]
   ],
   [
    [
     "「<ruby>代金<rt>だいきん</rt></ruby>を<ruby>相手<rt>あいて</rt></ruby>に<ruby>渡す<rt>わたす</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Giving the amount owed to the other party”?"
    ],
    [
     "<ruby>支払い<rt>しはらい</rt></ruby>",
     "Payment"
    ],
    [
     "<ruby>現金<rt>げんきん</rt></ruby>",
     "Cash"
    ],
    [
     "<ruby>会計<rt>かいけい</rt></ruby>",
     "Billing"
    ],
    [
     "<ruby>支払い<rt>しはらい</rt></ruby>は「<ruby>代金<rt>だいきん</rt></ruby>を<ruby>相手<rt>あいて</rt></ruby>に<ruby>渡す<rt>わたす</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Payment — Giving the amount owed to the other party."
    ]
   ],
   [
    [
     "「<ruby>紙幣<rt>しへい</rt></ruby>や<ruby>硬貨<rt>こうか</rt></ruby>で<ruby>持っ<rt>もっ</rt></ruby>ているお<ruby>金<rt>かね</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Money held as notes or coins”?"
    ],
    [
     "<ruby>現金<rt>げんきん</rt></ruby>",
     "Cash"
    ],
    [
     "<ruby>税込<rt>ぜいこみ</rt></ruby>",
     "Tax included"
    ],
    [
     "<ruby>館内利用<rt>かんないりよう</rt></ruby>",
     "In-house extras"
    ],
    [
     "<ruby>現金<rt>げんきん</rt></ruby>は「<ruby>紙幣<rt>しへい</rt></ruby>や<ruby>硬貨<rt>こうか</rt></ruby>で<ruby>持っ<rt>もっ</rt></ruby>ているお<ruby>金<rt>かね</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Cash — Money held as notes or coins."
    ]
   ],
   [
    [
     "「<ruby>表示<rt>ひょうじ</rt></ruby>された<ruby>金額<rt>きんがく</rt></ruby>にすでに<ruby>税<rt>ぜい</rt></ruby>が<ruby>入っ<rt>はいっ</rt></ruby>ていること」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The displayed price already covers tax”?"
    ],
    [
     "<ruby>税込<rt>ぜいこみ</rt></ruby>",
     "Tax included"
    ],
    [
     "<ruby>会計<rt>かいけい</rt></ruby>",
     "Billing"
    ],
    [
     "<ruby>飲料<rt>いんりょう</rt></ruby>",
     "Beverage"
    ],
    [
     "<ruby>税込<rt>ぜいこみ</rt></ruby>は「<ruby>表示<rt>ひょうじ</rt></ruby>された<ruby>金額<rt>きんがく</rt></ruby>にすでに<ruby>税<rt>ぜい</rt></ruby>が<ruby>入っ<rt>はいっ</rt></ruby>ていること」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Tax included — The displayed price already covers tax."
    ]
   ]
  ],
  "base": 6,
  "terms": 15
 },
 {
  "title": [
   "<ruby>宿泊<rt>しゅくはく</rt></ruby>プランと<ruby>企画<rt>きかく</rt></ruby>",
   "Planning a stay"
  ],
  "p": "23–27",
  "v": [
   [
    "<ruby>企画<rt>きかく</rt></ruby>",
    "Planning"
   ],
   [
    "<ruby>連泊<rt>れんぱく</rt></ruby>",
    "Consecutive nights"
   ],
   [
    "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
    "One night with two meals"
   ],
   [
    "<ruby>預り金<rt>あずかりきん</rt></ruby>",
    "Deposit"
   ],
   [
    "<ruby>手数料<rt>てすうりょう</rt></ruby>",
    "Commission"
   ],
   [
    "<ruby>個人<rt>こじん</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby>",
    "Independent travel"
   ],
   [
    "<ruby>旅行会社<rt>りょこうがいしゃ</rt></ruby>",
    "Travel agency"
   ],
   [
    "<ruby>特典<rt>とくてん</rt></ruby>",
    "Perk"
   ],
   [
    "<ruby>需要<rt>じゅよう</rt></ruby>",
    "Demand"
   ],
   [
    "ウォークイン",
    "Walk-in"
   ],
   [
    "B＆B",
    "Bed and breakfast"
   ],
   [
    "ダイレクトブッキング",
    "Direct booking"
   ]
  ],
  "q": [
   [
    [
     "「<ruby>家族<rt>かぞく</rt></ruby>で<ruby>同じ<rt>おなじ</rt></ruby><ruby>旅館<rt>りょかん</rt></ruby>に<ruby>金曜日<rt>きんようび</rt></ruby>から<ruby>日曜日<rt>にちようび</rt></ruby>まで<ruby>泊まり<rt>とまり</rt></ruby>ます。<ruby>子ども<rt>こども</rt></ruby><ruby>向け<rt>むけ</rt></ruby>の<ruby>特典<rt>とくてん</rt></ruby>がほしいです。」どの<ruby>企画<rt>きかく</rt></ruby>が<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A family stays at one inn from Friday to Sunday and wants perks for children. Which offer fits?"
    ],
    [
     "<ruby>家族<rt>かぞく</rt></ruby><ruby>向け<rt>むけ</rt></ruby><ruby>連泊<rt>れんぱく</rt></ruby>プラン",
     "Family multi-night offer"
    ],
    [
     "<ruby>日帰り<rt>ひがえり</rt></ruby>プラン",
     "Day trip plan"
    ],
    [
     "<ruby>一人<rt>ひとり</rt></ruby><ruby>用<rt>よう</rt></ruby>の<ruby>一泊<rt>いっぱく</rt></ruby>プラン",
     "One night for a solo traveler"
    ],
    [
     "<ruby>同じ<rt>おなじ</rt></ruby><ruby>施設<rt>しせつ</rt></ruby>に<ruby>続け<rt>つづけ</rt></ruby>て<ruby>二泊<rt>にはく</rt></ruby><ruby>以上<rt>いじょう</rt></ruby>することを<ruby>連泊<rt>れんぱく</rt></ruby>といいます。<ruby>目的<rt>もくてき</rt></ruby>に<ruby>合わせ<rt>あわせ</rt></ruby>て<ruby>特典<rt>とくてん</rt></ruby>を<ruby>考え<rt>かんがえ</rt></ruby>ます。",
     "Two or more consecutive nights at one property form a multi-night stay. Match perks to guest needs."
    ]
   ],
   [
    [
     "サービスの<ruby>利用<rt>りよう</rt></ruby>を<ruby>保証<rt>ほしょう</rt></ruby>するために<ruby>先に<rt>さきに</rt></ruby><ruby>預かる<rt>あずかる</rt></ruby>お<ruby>金<rt>かね</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか。",
     "What money is held in advance as a guarantee?"
    ],
    [
     "デポジット",
     "Deposit"
    ],
    [
     "<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>",
     "Bathing tax"
    ],
    [
     "キャンセル<ruby>料<rt>りょう</rt></ruby>",
     "Cancellation fee"
    ],
    [
     "<ruby>預り金<rt>あずかりきん</rt></ruby>は<ruby>利用<rt>りよう</rt></ruby>を<ruby>保証<rt>ほしょう</rt></ruby>するためのものです。",
     "A deposit secures the service."
    ]
   ],
   [
    [
     "インターネット<ruby>上<rt>じょう</rt></ruby>の<ruby>旅行会社<rt>りょこうがいしゃ</rt></ruby>を<ruby>何と<rt>なんと</rt></ruby>いいますか。",
     "What is a travel agency operating online called?"
    ],
    [
     "OTA",
     "OTA"
    ],
    [
     "FIT",
     "FIT"
    ],
    [
     "ADR",
     "ADR"
    ],
    [
     "OTAはオンライン<ruby>旅行会社<rt>りょこうがいしゃ</rt></ruby>です。FITは<ruby>団体<rt>だんたい</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby>ではなく<ruby>自分<rt>じぶん</rt></ruby>で<ruby>計画<rt>けいかく</rt></ruby>する<ruby>個人<rt>こじん</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>です。",
     "An OTA is an online travel agency. FIT refers to independent travelers organizing their own trip."
    ]
   ],
   [
    [
     "<ruby>空室<rt>くうしつ</rt></ruby>や<ruby>予約<rt>よやく</rt></ruby>の<ruby>状況<rt>じょうきょう</rt></ruby>に<ruby>合わせ<rt>あわせ</rt></ruby>て<ruby>価格<rt>かかく</rt></ruby>を<ruby>変える<rt>かえる</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>はどれですか。",
     "What method adjusts prices according to availability and bookings?"
    ],
    [
     "ダイナミックプライシング",
     "Dynamic pricing"
    ],
    [
     "<ruby>定額<rt>ていがく</rt></ruby><ruby>販売<rt>はんばい</rt></ruby>",
     "Fixed pricing"
    ],
    [
     "<ruby>無料<rt>むりょう</rt></ruby><ruby>提供<rt>ていきょう</rt></ruby>",
     "Free service"
    ],
    [
     "<ruby>需要<rt>じゅよう</rt></ruby>が<ruby>高い<rt>たかい</rt></ruby><ruby>日<rt>ひ</rt></ruby>と<ruby>低い<rt>ひくい</rt></ruby><ruby>日<rt>ひ</rt></ruby>で<ruby>料金<rt>りょうきん</rt></ruby>を<ruby>調整<rt>ちょうせい</rt></ruby>し、<ruby>収益<rt>しゅうえき</rt></ruby>を<ruby>増やし<rt>ふやし</rt></ruby>ます。",
     "Rates change with demand to improve revenue."
    ]
   ],
   [
    [
     "<ruby>海外<rt>かいがい</rt></ruby>から<ruby>日本<rt>にほん</rt></ruby><ruby>文化<rt>ぶんか</rt></ruby>を<ruby>体験<rt>たいけん</rt></ruby>したい<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>来ま<rt>きま</rt></ruby>す。どの<ruby>企画<rt>きかく</rt></ruby>が<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Visitors from abroad want to experience Japanese culture. Which offer fits?"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby>と<ruby>地域<rt>ちいき</rt></ruby>の<ruby>茶道<rt>さどう</rt></ruby><ruby>体験<rt>たいけん</rt></ruby>",
     "A stay with a local tea ceremony"
    ],
    [
     "<ruby>会議<rt>かいぎ</rt></ruby><ruby>室<rt>しつ</rt></ruby>だけの<ruby>貸し出し<rt>かしだし</rt></ruby>",
     "Meeting room rental only"
    ],
    [
     "<ruby>駐車<rt>ちゅうしゃ</rt></ruby><ruby>場<rt>じょう</rt></ruby>の<ruby>月極<rt>つきぎめ</rt></ruby><ruby>契約<rt>けいやく</rt></ruby>",
     "Monthly parking"
    ],
    [
     "インバウンドは<ruby>海外<rt>かいがい</rt></ruby>から<ruby>来る<rt>くる</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>関係<rt>かんけい</rt></ruby>する<ruby>言葉<rt>ことば</rt></ruby>です。<ruby>客層<rt>きゃくそう</rt></ruby>のニーズを<ruby>調べ<rt>しらべ</rt></ruby>て<ruby>企画<rt>きかく</rt></ruby>します。",
     "Inbound tourism concerns visitors from abroad. Research the target group’s needs."
    ]
   ],
   [
    [
     "<ruby>動物<rt>どうぶつ</rt></ruby><ruby>性<rt>せい</rt></ruby>の<ruby>食品<rt>しょくひん</rt></ruby>を<ruby>食べ<rt>たべ</rt></ruby>ないビーガン<ruby>向け<rt>むけ</rt></ruby>に<ruby>何を<rt>なにを</rt></ruby><ruby>企画<rt>きかく</rt></ruby>しますか。",
     "What plan suits vegan guests who avoid animal products?"
    ],
    [
     "<ruby>地元<rt>じもと</rt></ruby>の<ruby>野菜<rt>やさい</rt></ruby>と<ruby>昆布<rt>こんぶ</rt></ruby>のだしを<ruby>使う<rt>つかう</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>",
     "Local vegetables in kelp stock"
    ],
    [
     "<ruby>魚<rt>さかな</rt></ruby>のだしで<ruby>作る<rt>つくる</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>",
     "Fish stock dishes"
    ],
    [
     "<ruby>卵<rt>たまご</rt></ruby>と<ruby>牛乳<rt>ぎゅうにゅう</rt></ruby>のお<ruby>菓子<rt>かし</rt></ruby>",
     "Egg and milk sweets"
    ],
    [
     "だしや<ruby>調味<rt>ちょうみ</rt></ruby><ruby>料<rt>りょう</rt></ruby>も<ruby>含め<rt>ふくめ</rt></ruby>て<ruby>食材<rt>しょくざい</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Check ingredients in stocks and seasonings too."
    ]
   ],
   [
    [
     "<ruby>旅行会社<rt>りょこうがいしゃ</rt></ruby>を<ruby>通さ<rt>とおさ</rt></ruby>ず、<ruby>旅館<rt>りょかん</rt></ruby>に<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>電話<rt>でんわ</rt></ruby>をして<ruby>予約<rt>よやく</rt></ruby>しました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "The guest called the inn directly without an agency. Which option fits?"
    ],
    [
     "ダイレクトブッキング",
     "Direct booking"
    ],
    [
     "OTA",
     "Online travel agency"
    ],
    [
     "FIT",
     "Independent traveler"
    ],
    [
     "<ruby>施設<rt>しせつ</rt></ruby>と<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>契約<rt>けいやく</rt></ruby>する<ruby>方法<rt>ほうほう</rt></ruby>です。",
     "The agreement is directly with the property."
    ]
   ],
   [
    [
     "<ruby>複数<rt>ふくすう</rt></ruby>の<ruby>宿<rt>やど</rt></ruby>をネットで<ruby>販売<rt>はんばい</rt></ruby>し、<ruby>予約<rt>よやく</rt></ruby>を<ruby>仲介<rt>ちゅうかい</rt></ruby>する<ruby>会社<rt>かいしゃ</rt></ruby>です。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A company sells stays at many hotels online and handles bookings. Which option fits?"
    ],
    [
     "OTA",
     "Online travel agency"
    ],
    [
     "FIT",
     "Independent traveler"
    ],
    [
     "ダイレクトブッキング",
     "Direct booking"
    ],
    [
     "<ruby>販売<rt>はんばい</rt></ruby>の<ruby>手数料<rt>てすうりょう</rt></ruby>がかかる<ruby>場合<rt>ばあい</rt></ruby>があります。",
     "An intermediary may charge commission."
    ]
   ],
   [
    [
     "<ruby>団体<rt>だんたい</rt></ruby>ツアーを<ruby>使わ<rt>つかわ</rt></ruby>ず、<ruby>自分<rt>じぶん</rt></ruby>で<ruby>行き先<rt>いきさき</rt></ruby>を<ruby>決める<rt>きめる</rt></ruby><ruby>人<rt>ひと</rt></ruby>です。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A person chooses destinations independently of group tours. Which option fits?"
    ],
    [
     "FIT",
     "Independent traveler"
    ],
    [
     "ダイレクトブッキング",
     "Direct booking"
    ],
    [
     "OTA",
     "Online travel agency"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>の<ruby>方法<rt>ほうほう</rt></ruby>ではなく<ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>の<ruby>種類<rt>しゅるい</rt></ruby>です。",
     "This describes a traveler, not a channel."
    ]
   ],
   [
    [
     "<ruby>予算<rt>よさん</rt></ruby>に<ruby>余裕<rt>よゆう</rt></ruby>があり、<ruby>寝室<rt>しんしつ</rt></ruby>と<ruby>居間<rt>いま</rt></ruby>が<ruby>別<rt>べつ</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>を<ruby>希望<rt>きぼう</rt></ruby>しています。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A guest with a generous budget wants separate sleeping and living areas. Which option fits?"
    ],
    [
     "スイートルーム",
     "Suite"
    ],
    [
     "ランチビュッフェ",
     "Lunch buffet"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby><ruby>割引<rt>わりびき</rt></ruby>",
     "Multi-night discount"
    ],
    [
     "<ruby>広い<rt>ひろい</rt></ruby><ruby>特別<rt>とくべつ</rt></ruby><ruby>室<rt>しつ</rt></ruby>を<ruby>提案<rt>ていあん</rt></ruby>します。",
     "Suggest a spacious premium room."
    ]
   ],
   [
    [
     "<ruby>近所<rt>きんじょ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>が<ruby>昼<rt>ひる</rt></ruby>にいろいろな<ruby>料理<rt>りょうり</rt></ruby>を<ruby>自由<rt>じゆう</rt></ruby>に<ruby>選び<rt>えらび</rt></ruby>たいそうです。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Local residents want to select from many dishes at midday. Which option fits?"
    ],
    [
     "ランチビュッフェ",
     "Lunch buffet"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby><ruby>割引<rt>わりびき</rt></ruby>",
     "Multi-night discount"
    ],
    [
     "スイートルーム",
     "Suite"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>以外<rt>いがい</rt></ruby>の<ruby>企画<rt>きかく</rt></ruby>もできます。",
     "Plans can also serve non-residents."
    ]
   ],
   [
    [
     "<ruby>同じ<rt>おなじ</rt></ruby><ruby>部屋<rt>へや</rt></ruby>に<ruby>五泊<rt>ごはく</rt></ruby>する<ruby>人<rt>ひと</rt></ruby>の<ruby>負担<rt>ふたん</rt></ruby>を<ruby>減らし<rt>へらし</rt></ruby>たいです。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You want to cut the cost for guests staying five nights in one room. Which option fits?"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby><ruby>割引<rt>わりびき</rt></ruby>",
     "Multi-night discount"
    ],
    [
     "スイートルーム",
     "Suite"
    ],
    [
     "ランチビュッフェ",
     "Lunch buffet"
    ],
    [
     "<ruby>泊数<rt>はくすう</rt></ruby>に<ruby>応じ<rt>おうじ</rt></ruby>て<ruby>安く<rt>やすく</rt></ruby>します。",
     "Discount according to length of stay."
    ]
   ],
   [
    [
     "「<ruby>朝<rt>あさ</rt></ruby>と<ruby>夜<rt>よる</rt></ruby>の<ruby>食事<rt>しょくじ</rt></ruby>を<ruby>付け<rt>つけ</rt></ruby>たいです。<ruby>飲み物<rt>のみもの</rt></ruby>や<ruby>体験<rt>たいけん</rt></ruby>は<ruby>別<rt>べつ</rt></ruby>に<ruby>払い<rt>はらい</rt></ruby>ます」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "I want dinner and breakfast for one night and will pay for drinks and activities separately. Which option fits?"
    ],
    [
     "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
     "One night with two meals"
    ],
    [
     "B＆B",
     "Bed and breakfast"
    ],
    [
     "オールインクルーシブ",
     "All-inclusive"
    ],
    [
     "<ruby>旅館<rt>りょかん</rt></ruby>でよくある<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>朝食<rt>ちょうしょく</rt></ruby>のセットです。",
     "A typical inn plan includes dinner and breakfast."
    ]
   ],
   [
    [
     "「<ruby>朝食<rt>ちょうしょく</rt></ruby>だけ<ruby>付け<rt>つけ</rt></ruby>て、<ruby>夕食<rt>ゆうしょく</rt></ruby>は<ruby>外<rt>そと</rt></ruby>で<ruby>食べ<rt>たべ</rt></ruby>ます」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "I want only breakfast included and will eat dinner out. Which option fits?"
    ],
    [
     "B＆B",
     "Bed and breakfast"
    ],
    [
     "オールインクルーシブ",
     "All-inclusive"
    ],
    [
     "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
     "One night with two meals"
    ],
    [
     "ベッドと<ruby>朝食<rt>ちょうしょく</rt></ruby>を<ruby>組み合わせ<rt>くみあわせ</rt></ruby>たプランです。",
     "The rate covers a bed and breakfast."
    ]
   ],
   [
    [
     "「<ruby>飲み物<rt>のみもの</rt></ruby>、<ruby>軽食<rt>けいしょく</rt></ruby>、<ruby>体験<rt>たいけん</rt></ruby>もまとめて<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>に<ruby>入れ<rt>いれ</rt></ruby>たいです」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "I want drinks, snacks and activities bundled in the room price. Which option fits?"
    ],
    [
     "オールインクルーシブ",
     "All-inclusive"
    ],
    [
     "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
     "One night with two meals"
    ],
    [
     "B＆B",
     "Bed and breakfast"
    ],
    [
     "どのサービスまで<ruby>含む<rt>ふくむ</rt></ruby>か<ruby>施設<rt>しせつ</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Check exactly which services the package includes."
    ]
   ],
   [
    [
     "<ruby>初めて<rt>はじめて</rt></ruby><ruby>来<rt>き</rt></ruby>た<ruby>方<rt>ほう</rt></ruby>が「<ruby>予約<rt>よやく</rt></ruby>はありません。<ruby>今夜<rt>こんや</rt></ruby><ruby>泊まれ<rt>とまれ</rt></ruby>ますか」と<ruby>言い<rt>いい</rt></ruby>ました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A first-time visitor arrives without booking and asks to stay tonight. Which option fits?"
    ],
    [
     "ウォークイン",
     "Walk-in"
    ],
    [
     "リピーター",
     "Repeat guest"
    ],
    [
     "ノーショー",
     "No-show"
    ],
    [
     "<ruby>空室<rt>くうしつ</rt></ruby>を<ruby>調べ<rt>しらべ</rt></ruby>てから<ruby>受け付け<rt>うけつけ</rt></ruby>ます。",
     "Check availability before accepting a walk-in."
    ]
   ],
   [
    [
     "「<ruby>毎年<rt>まいとし</rt></ruby>この<ruby>宿<rt>やど</rt></ruby>を<ruby>予約<rt>よやく</rt></ruby>しています。<ruby>今年<rt>ことし</rt></ruby>で<ruby>五回目<rt>ごかいめ</rt></ruby>です」どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "I book this inn every year. This is my fifth visit. Which option fits?"
    ],
    [
     "リピーター",
     "Repeat guest"
    ],
    [
     "ノーショー",
     "No-show"
    ],
    [
     "ウォークイン",
     "Walk-in"
    ],
    [
     "<ruby>繰り返し<rt>くりかえし</rt></ruby><ruby>利用<rt>りよう</rt></ruby>する<ruby>お客様<rt>おきゃくさま</rt></ruby>です。",
     "The guest has returned several times."
    ]
   ],
   [
    [
     "<ruby>昨日<rt>きのう</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>の<ruby>方<rt>ほう</rt></ruby>が<ruby>来<rt>こ</rt></ruby>ず、<ruby>連絡<rt>れんらく</rt></ruby>もないまま<ruby>朝<rt>あさ</rt></ruby>になりました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Yesterday’s booked guest neither appeared nor contacted the hotel overnight. Which option fits?"
    ],
    [
     "ノーショー",
     "No-show"
    ],
    [
     "ウォークイン",
     "Walk-in"
    ],
    [
     "リピーター",
     "Repeat guest"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>があるのに<ruby>来<rt>こ</rt></ruby>ない<ruby>場合<rt>ばあい</rt></ruby>です。",
     "The guest was expected but never arrived."
    ]
   ],
   [
    [
     "「<ruby>新しい<rt>あたらしい</rt></ruby>プランや<ruby>行事<rt>ぎょうじ</rt></ruby>を<ruby>考える<rt>かんがえる</rt></ruby><ruby>仕事<rt>しごと</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Designing new packages and events”?"
    ],
    [
     "<ruby>企画<rt>きかく</rt></ruby>",
     "Planning"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby>",
     "Consecutive nights"
    ],
    [
     "<ruby>預り金<rt>あずかりきん</rt></ruby>",
     "Deposit"
    ],
    [
     "<ruby>企画<rt>きかく</rt></ruby>は「<ruby>新しい<rt>あたらしい</rt></ruby>プランや<ruby>行事<rt>ぎょうじ</rt></ruby>を<ruby>考える<rt>かんがえる</rt></ruby><ruby>仕事<rt>しごと</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Planning — Designing new packages and events."
    ]
   ],
   [
    [
     "「<ruby>同じ<rt>おなじ</rt></ruby><ruby>宿<rt>やど</rt></ruby>に<ruby>二晩<rt>ふたばん</rt></ruby><ruby>以上<rt>いじょう</rt></ruby><ruby>続け<rt>つづけ</rt></ruby>て<ruby>泊まる<rt>とまる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Staying at the same property for at least two nights in a row”?"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby>",
     "Consecutive nights"
    ],
    [
     "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
     "One night with two meals"
    ],
    [
     "<ruby>手数料<rt>てすうりょう</rt></ruby>",
     "Commission"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby>は「<ruby>同じ<rt>おなじ</rt></ruby><ruby>宿<rt>やど</rt></ruby>に<ruby>二晩<rt>ふたばん</rt></ruby><ruby>以上<rt>いじょう</rt></ruby><ruby>続け<rt>つづけ</rt></ruby>て<ruby>泊まる<rt>とまる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Consecutive nights — Staying at the same property for at least two nights in a row."
    ]
   ],
   [
    [
     "「<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>翌朝<rt>よくあさ</rt></ruby>の<ruby>食事<rt>しょくじ</rt></ruby>が<ruby>付く<rt>つく</rt></ruby><ruby>一晩<rt>ひとばん</rt></ruby>の<ruby>宿泊<rt>しゅくはく</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “An overnight stay including dinner and breakfast”?"
    ],
    [
     "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
     "One night with two meals"
    ],
    [
     "<ruby>預り金<rt>あずかりきん</rt></ruby>",
     "Deposit"
    ],
    [
     "<ruby>個人<rt>こじん</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby>",
     "Independent travel"
    ],
    [
     "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>は「<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>翌朝<rt>よくあさ</rt></ruby>の<ruby>食事<rt>しょくじ</rt></ruby>が<ruby>付く<rt>つく</rt></ruby><ruby>一晩<rt>ひとばん</rt></ruby>の<ruby>宿泊<rt>しゅくはく</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "One night with two meals — An overnight stay including dinner and breakfast."
    ]
   ],
   [
    [
     "「<ruby>利用<rt>りよう</rt></ruby>の<ruby>保証<rt>ほしょう</rt></ruby>のため<ruby>施設<rt>しせつ</rt></ruby>が<ruby>先に<rt>さきに</rt></ruby><ruby>受け取る<rt>うけとる</rt></ruby>お<ruby>金<rt>かね</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Money held by the hotel to secure a service”?"
    ],
    [
     "<ruby>預り金<rt>あずかりきん</rt></ruby>",
     "Deposit"
    ],
    [
     "<ruby>手数料<rt>てすうりょう</rt></ruby>",
     "Commission"
    ],
    [
     "<ruby>旅行会社<rt>りょこうがいしゃ</rt></ruby>",
     "Travel agency"
    ],
    [
     "<ruby>預り金<rt>あずかりきん</rt></ruby>は「<ruby>利用<rt>りよう</rt></ruby>の<ruby>保証<rt>ほしょう</rt></ruby>のため<ruby>施設<rt>しせつ</rt></ruby>が<ruby>先に<rt>さきに</rt></ruby><ruby>受け取る<rt>うけとる</rt></ruby>お<ruby>金<rt>かね</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Deposit — Money held by the hotel to secure a service."
    ]
   ],
   [
    [
     "「<ruby>予約<rt>よやく</rt></ruby>を<ruby>仲介<rt>ちゅうかい</rt></ruby>した<ruby>会社<rt>かいしゃ</rt></ruby>に<ruby>払う<rt>はらう</rt></ruby><ruby>費用<rt>ひよう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The fee paid to a booking intermediary”?"
    ],
    [
     "<ruby>手数料<rt>てすうりょう</rt></ruby>",
     "Commission"
    ],
    [
     "<ruby>個人<rt>こじん</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby>",
     "Independent travel"
    ],
    [
     "<ruby>特典<rt>とくてん</rt></ruby>",
     "Perk"
    ],
    [
     "<ruby>手数料<rt>てすうりょう</rt></ruby>は「<ruby>予約<rt>よやく</rt></ruby>を<ruby>仲介<rt>ちゅうかい</rt></ruby>した<ruby>会社<rt>かいしゃ</rt></ruby>に<ruby>払う<rt>はらう</rt></ruby><ruby>費用<rt>ひよう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Commission — The fee paid to a booking intermediary."
    ]
   ],
   [
    [
     "「<ruby>団体<rt>だんたい</rt></ruby>ツアーに<ruby>入ら<rt>はいら</rt></ruby>ず<ruby>自分<rt>じぶん</rt></ruby>で<ruby>計画<rt>けいかく</rt></ruby>する<ruby>旅<rt>たび</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Organizing a trip independently of a tour group”?"
    ],
    [
     "<ruby>個人<rt>こじん</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby>",
     "Independent travel"
    ],
    [
     "<ruby>旅行会社<rt>りょこうがいしゃ</rt></ruby>",
     "Travel agency"
    ],
    [
     "<ruby>需要<rt>じゅよう</rt></ruby>",
     "Demand"
    ],
    [
     "<ruby>個人<rt>こじん</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby>は「<ruby>団体<rt>だんたい</rt></ruby>ツアーに<ruby>入ら<rt>はいら</rt></ruby>ず<ruby>自分<rt>じぶん</rt></ruby>で<ruby>計画<rt>けいかく</rt></ruby>する<ruby>旅<rt>たび</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Independent travel — Organizing a trip independently of a tour group."
    ]
   ],
   [
    [
     "「<ruby>宿<rt>やど</rt></ruby>や<ruby>交通<rt>こうつう</rt></ruby>の<ruby>手配<rt>てはい</rt></ruby>を<ruby>仕事<rt>しごと</rt></ruby>にする<ruby>会社<rt>かいしゃ</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A business arranging accommodation and transport”?"
    ],
    [
     "<ruby>旅行会社<rt>りょこうがいしゃ</rt></ruby>",
     "Travel agency"
    ],
    [
     "<ruby>特典<rt>とくてん</rt></ruby>",
     "Perk"
    ],
    [
     "ウォークイン",
     "Walk-in"
    ],
    [
     "<ruby>旅行会社<rt>りょこうがいしゃ</rt></ruby>は「<ruby>宿<rt>やど</rt></ruby>や<ruby>交通<rt>こうつう</rt></ruby>の<ruby>手配<rt>てはい</rt></ruby>を<ruby>仕事<rt>しごと</rt></ruby>にする<ruby>会社<rt>かいしゃ</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Travel agency — A business arranging accommodation and transport."
    ]
   ],
   [
    [
     "「プランを<ruby>選ぶ<rt>えらぶ</rt></ruby>と<ruby>追加<rt>ついか</rt></ruby>でもらえるサービス」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “An extra benefit tied to a package”?"
    ],
    [
     "<ruby>特典<rt>とくてん</rt></ruby>",
     "Perk"
    ],
    [
     "<ruby>需要<rt>じゅよう</rt></ruby>",
     "Demand"
    ],
    [
     "B＆B",
     "Bed and breakfast"
    ],
    [
     "<ruby>特典<rt>とくてん</rt></ruby>は「プランを<ruby>選ぶ<rt>えらぶ</rt></ruby>と<ruby>追加<rt>ついか</rt></ruby>でもらえるサービス」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Perk — An extra benefit tied to a package."
    ]
   ],
   [
    [
     "「その<ruby>日<rt>ひ</rt></ruby>に<ruby>泊まり<rt>とまり</rt></ruby>たいという<ruby>お客様<rt>おきゃくさま</rt></ruby>の<ruby>希望<rt>きぼう</rt></ruby>の<ruby>大き<rt>おおき</rt></ruby>さ」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “How strongly travelers want rooms for a date”?"
    ],
    [
     "<ruby>需要<rt>じゅよう</rt></ruby>",
     "Demand"
    ],
    [
     "ウォークイン",
     "Walk-in"
    ],
    [
     "ダイレクトブッキング",
     "Direct booking"
    ],
    [
     "<ruby>需要<rt>じゅよう</rt></ruby>は「その<ruby>日<rt>ひ</rt></ruby>に<ruby>泊まり<rt>とまり</rt></ruby>たいという<ruby>お客様<rt>おきゃくさま</rt></ruby>の<ruby>希望<rt>きぼう</rt></ruby>の<ruby>大き<rt>おおき</rt></ruby>さ」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Demand — How strongly travelers want rooms for a date."
    ]
   ],
   [
    [
     "「<ruby>予約<rt>よやく</rt></ruby>をしないで<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>宿<rt>やど</rt></ruby>に<ruby>来る<rt>くる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Arriving at a hotel without an advance booking”?"
    ],
    [
     "ウォークイン",
     "Walk-in"
    ],
    [
     "B＆B",
     "Bed and breakfast"
    ],
    [
     "<ruby>企画<rt>きかく</rt></ruby>",
     "Planning"
    ],
    [
     "ウォークインは「<ruby>予約<rt>よやく</rt></ruby>をしないで<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>宿<rt>やど</rt></ruby>に<ruby>来る<rt>くる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Walk-in — Arriving at a hotel without an advance booking."
    ]
   ],
   [
    [
     "「<ruby>宿泊<rt>しゅくはく</rt></ruby>と<ruby>朝食<rt>ちょうしょく</rt></ruby>だけを<ruby>組み合わせ<rt>くみあわせ</rt></ruby>たプラン」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A stay with only the morning meal included”?"
    ],
    [
     "B＆B",
     "Bed and breakfast"
    ],
    [
     "ダイレクトブッキング",
     "Direct booking"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby>",
     "Consecutive nights"
    ],
    [
     "B＆Bは「<ruby>宿泊<rt>しゅくはく</rt></ruby>と<ruby>朝食<rt>ちょうしょく</rt></ruby>だけを<ruby>組み合わせ<rt>くみあわせ</rt></ruby>たプラン」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Bed and breakfast — A stay with only the morning meal included."
    ]
   ],
   [
    [
     "「<ruby>仲介<rt>ちゅうかい</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>を<ruby>通さ<rt>とおさ</rt></ruby>ず<ruby>宿<rt>やど</rt></ruby>と<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>予約<rt>よやく</rt></ruby>すること」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Booking with the property without an intermediary”?"
    ],
    [
     "ダイレクトブッキング",
     "Direct booking"
    ],
    [
     "<ruby>企画<rt>きかく</rt></ruby>",
     "Planning"
    ],
    [
     "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
     "One night with two meals"
    ],
    [
     "ダイレクトブッキングは「<ruby>仲介<rt>ちゅうかい</rt></ruby><ruby>会社<rt>かいしゃ</rt></ruby>を<ruby>通さ<rt>とおさ</rt></ruby>ず<ruby>宿<rt>やど</rt></ruby>と<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>予約<rt>よやく</rt></ruby>すること」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Direct booking — Booking with the property without an intermediary."
    ]
   ]
  ],
  "base": 6,
  "terms": 18
 },
 {
  "title": [
   "<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>と<ruby>売上<rt>うりあげ</rt></ruby>",
   "Occupancy & revenue"
  ],
  "p": "27–29",
  "v": [
   [
    "<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>",
    "Occupancy rate"
   ],
   [
    "<ruby>売上<rt>うりあげ</rt></ruby>",
    "Revenue"
   ],
   [
    "<ruby>平均<rt>へいきん</rt></ruby>",
    "Average"
   ],
   [
    "<ruby>単価<rt>たんか</rt></ruby>",
    "Unit price"
   ],
   [
    "<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>",
    "Available for sale"
   ],
   [
    "<ruby>収益<rt>しゅうえき</rt></ruby>",
    "Earnings"
   ],
   [
    "<ruby>利益<rt>りえき</rt></ruby>",
    "Profit"
   ],
   [
    "<ruby>予測<rt>よそく</rt></ruby>",
    "Forecast"
   ],
   [
    "オールインクルーシブ",
    "All-inclusive"
   ],
   [
    "リピーター",
    "Repeat guest"
   ],
   [
    "オンシーズン",
    "Peak season"
   ],
   [
    "オフシーズン",
    "Low season"
   ]
  ],
  "q": [
   [
    [
     "<ruby>販売<rt>はんばい</rt></ruby>できる<ruby>客室<rt>きゃくしつ</rt></ruby>は80<ruby>室<rt>しつ</rt></ruby>です。<ruby>今日<rt>きょう</rt></ruby>は60<ruby>室<rt>しつ</rt></ruby>が<ruby>売れ<rt>うれ</rt></ruby>ました。<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>は<ruby>何<rt>なん</rt></ruby>％ですか。",
     "There are 80 available rooms and 60 sold today. What is occupancy?"
    ],
    [
     "75％",
     "75%"
    ],
    [
     "60％",
     "60%"
    ],
    [
     "80％",
     "80%"
    ],
    [
     "<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>（OCC）は<ruby>売れ<rt>うれ</rt></ruby>た<ruby>室数<rt>しつすう</rt></ruby>÷<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>な<ruby>室数<rt>しつすう</rt></ruby>×100です。60÷80は0.75です。",
     "OCC is rooms sold divided by rooms available times 100. 60 divided by 80 is 0.75."
    ]
   ],
   [
    [
     "10<ruby>室<rt>しつ</rt></ruby>が<ruby>売れ<rt>うれ</rt></ruby>、<ruby>客室<rt>きゃくしつ</rt></ruby>の<ruby>売上<rt>うりあげ</rt></ruby>は12<ruby>万<rt>まん</rt></ruby><ruby>円<rt>えん</rt></ruby>です。ADRはいくらですか。",
     "Ten rooms sold for ¥120,000 in room revenue. What is ADR?"
    ],
    [
     "12000<ruby>円<rt>えん</rt></ruby>",
     "¥12,000"
    ],
    [
     "1200<ruby>円<rt>えん</rt></ruby>",
     "¥1,200"
    ],
    [
     "120000<ruby>円<rt>えん</rt></ruby>",
     "¥120,000"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>平均<rt>へいきん</rt></ruby><ruby>単価<rt>たんか</rt></ruby>（ADR）は<ruby>客室<rt>きゃくしつ</rt></ruby>の<ruby>売上<rt>うりあげ</rt></ruby>を<ruby>売れ<rt>うれ</rt></ruby>た<ruby>室数<rt>しつすう</rt></ruby>で<ruby>割り<rt>わり</rt></ruby>ます。",
     "Divide room revenue by rooms sold for average daily rate."
    ]
   ],
   [
    [
     "<ruby>稼働<rt>かどう</rt></ruby><ruby>率<rt>りつ</rt></ruby>は70％で、ADRは1<ruby>万<rt>まん</rt></ruby><ruby>円<rt>えん</rt></ruby>です。RevPARはいくらですか。",
     "Occupancy is 70% and ADR is ¥10,000. What is RevPAR?"
    ],
    [
     "7000<ruby>円<rt>えん</rt></ruby>",
     "¥7,000"
    ],
    [
     "10000<ruby>円<rt>えん</rt></ruby>",
     "¥10,000"
    ],
    [
     "17000<ruby>円<rt>えん</rt></ruby>",
     "¥17,000"
    ],
    [
     "<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>な<ruby>一室<rt>いっしつ</rt></ruby>あたりの<ruby>売上<rt>うりあげ</rt></ruby>は0.7×10000です。",
     "Revenue per available room is 0.7 times 10,000."
    ]
   ],
   [
    [
     "<ruby>値下げ<rt>ねさげ</rt></ruby>で<ruby>満室<rt>まんしつ</rt></ruby>になりました。<ruby>売上<rt>うりあげ</rt></ruby>も<ruby>必ず<rt>かならず</rt></ruby><ruby>増え<rt>ふえ</rt></ruby>ますか。",
     "A discount fills the hotel. Does revenue always increase?"
    ],
    [
     "<ruby>単価<rt>たんか</rt></ruby>と<ruby>稼働<rt>かどう</rt></ruby><ruby>率<rt>りつ</rt></ruby>の<ruby>両方<rt>りょうほう</rt></ruby>による",
     "It depends on both rate and occupancy"
    ],
    [
     "<ruby>満室<rt>まんしつ</rt></ruby>なら<ruby>必ず<rt>かならず</rt></ruby><ruby>増える<rt>ふえる</rt></ruby>",
     "A full house always increases it"
    ],
    [
     "<ruby>単価<rt>たんか</rt></ruby>だけで<ruby>決まる<rt>きまる</rt></ruby>",
     "Only the rate matters"
    ],
    [
     "レベニューマネジメントでは<ruby>過去<rt>かこ</rt></ruby>のデータで<ruby>需要<rt>じゅよう</rt></ruby>を<ruby>予測<rt>よそく</rt></ruby>し、<ruby>価格<rt>かかく</rt></ruby>と<ruby>稼働<rt>かどう</rt></ruby><ruby>率<rt>りつ</rt></ruby>のバランスを<ruby>取り<rt>とり</rt></ruby>ます。",
     "Revenue management forecasts demand from past data and balances rates with occupancy."
    ]
   ],
   [
    [
     "100<ruby>室<rt>しつ</rt></ruby>のうち25<ruby>室<rt>しつ</rt></ruby>が<ruby>空室<rt>くうしつ</rt></ruby>です。<ruby>他<rt>ほか</rt></ruby>は<ruby>全部<rt>ぜんぶ</rt></ruby><ruby>売れ<rt>うれ</rt></ruby>ました。OCCはどれですか。",
     "25 of 100 rooms remain vacant and the rest sold. What is OCC?"
    ],
    [
     "75％",
     "75%"
    ],
    [
     "25％",
     "25%"
    ],
    [
     "100％",
     "100%"
    ],
    [
     "<ruby>売れ<rt>うれ</rt></ruby>た<ruby>部屋<rt>へや</rt></ruby>は100から25を<ruby>引い<rt>ひい</rt></ruby>た75<ruby>室<rt>しつ</rt></ruby>です。",
     "100 minus 25 gives 75 rooms sold."
    ]
   ],
   [
    [
     "<ruby>祭り<rt>まつり</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>は<ruby>毎年<rt>まいとし</rt></ruby><ruby>満室<rt>まんしつ</rt></ruby>です。<ruby>来年<rt>らいねん</rt></ruby>の<ruby>販売<rt>はんばい</rt></ruby><ruby>計画<rt>けいかく</rt></ruby>に<ruby>何を<rt>なにを</rt></ruby><ruby>使い<rt>つかい</rt></ruby>ますか。",
     "The festival sells out each year. What helps plan next year’s sales?"
    ],
    [
     "<ruby>過去<rt>かこ</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>と<ruby>地域<rt>ちいき</rt></ruby>の<ruby>予定<rt>よてい</rt></ruby>",
     "Past bookings and local events"
    ],
    [
     "<ruby>昨日<rt>きのう</rt></ruby>の<ruby>天気<rt>てんき</rt></ruby>だけ",
     "Yesterday’s weather only"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby>の<ruby>番号<rt>ばんごう</rt></ruby>だけ",
     "Room numbers only"
    ],
    [
     "<ruby>過去<rt>かこ</rt></ruby>の<ruby>実績<rt>じっせき</rt></ruby>と<ruby>市場<rt>しじょう</rt></ruby>の<ruby>動き<rt>うごき</rt></ruby>を<ruby>見<rt>み</rt></ruby>て<ruby>需要<rt>じゅよう</rt></ruby>を<ruby>予測<rt>よそく</rt></ruby>します。",
     "Use past performance and market trends to forecast demand."
    ]
   ],
   [
    [
     "20<ruby>室<rt>しつ</rt></ruby>のうち15<ruby>室<rt>しつ</rt></ruby>が<ruby>売れ<rt>うれ</rt></ruby>たので、75％と<ruby>報告<rt>ほうこく</rt></ruby>しました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You report 75% after selling 15 of 20 rooms. Which option fits?"
    ],
    [
     "OCC",
     "Occupancy"
    ],
    [
     "ADR",
     "Average daily rate"
    ],
    [
     "RevPAR",
     "Revenue per available room"
    ],
    [
     "15÷20を<ruby>百<rt>ひゃく</rt></ruby><ruby>分<rt>ふん</rt></ruby><ruby>率<rt>りつ</rt></ruby>にします。",
     "Express 15 divided by 20 as a percentage."
    ]
   ],
   [
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>売上<rt>うりあげ</rt></ruby>15<ruby>万<rt>まん</rt></ruby><ruby>円<rt>えん</rt></ruby>を<ruby>売れ<rt>うれ</rt></ruby>た15<ruby>室<rt>しつ</rt></ruby>で<ruby>割り<rt>わり</rt></ruby>ました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You divided ¥150,000 in room revenue by 15 rooms sold. Which option fits?"
    ],
    [
     "ADR",
     "Average daily rate"
    ],
    [
     "RevPAR",
     "Revenue per available room"
    ],
    [
     "OCC",
     "Occupancy"
    ],
    [
     "<ruby>売れ<rt>うれ</rt></ruby>た<ruby>部屋<rt>へや</rt></ruby>だけを<ruby>数え<rt>かぞえ</rt></ruby>ます。",
     "Only occupied rooms count here."
    ]
   ],
   [
    [
     "<ruby>売上<rt>うりあげ</rt></ruby>15<ruby>万<rt>まん</rt></ruby><ruby>円<rt>えん</rt></ruby>を<ruby>空室<rt>くうしつ</rt></ruby>も<ruby>含め<rt>ふくめ</rt></ruby>た<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>な20<ruby>室<rt>しつ</rt></ruby>で<ruby>割り<rt>わり</rt></ruby>ました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You divided ¥150,000 by all 20 available rooms including vacancies. Which option fits?"
    ],
    [
     "RevPAR",
     "Revenue per available room"
    ],
    [
     "OCC",
     "Occupancy"
    ],
    [
     "ADR",
     "Average daily rate"
    ],
    [
     "<ruby>一室<rt>いっしつ</rt></ruby>あたり7500<ruby>円<rt>えん</rt></ruby>です。",
     "This gives ¥7,500 per available room."
    ]
   ],
   [
    [
     "ADRが8000<ruby>円<rt>えん</rt></ruby>、<ruby>稼働<rt>かどう</rt></ruby><ruby>率<rt>りつ</rt></ruby>が75％の<ruby>時<rt>とき</rt></ruby>のRevPARは？",
     "Find RevPAR at ¥8,000 ADR and 75% occupancy. Which option fits?"
    ],
    [
     "6000<ruby>円<rt>えん</rt></ruby>",
     "¥6,000"
    ],
    [
     "8000<ruby>円<rt>えん</rt></ruby>",
     "¥8,000"
    ],
    [
     "10000<ruby>円<rt>えん</rt></ruby>",
     "¥10,000"
    ],
    [
     "8000×0.75で<ruby>計算<rt>けいさん</rt></ruby>します。",
     "Multiply 8,000 by 0.75."
    ]
   ],
   [
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>売上<rt>うりあげ</rt></ruby>16<ruby>万<rt>まん</rt></ruby><ruby>円<rt>えん</rt></ruby>で20<ruby>室<rt>しつ</rt></ruby>が<ruby>売れ<rt>うれ</rt></ruby>ました。ADRは？",
     "20 rooms sold for ¥160,000. Find ADR. Which option fits?"
    ],
    [
     "8000<ruby>円<rt>えん</rt></ruby>",
     "¥8,000"
    ],
    [
     "10000<ruby>円<rt>えん</rt></ruby>",
     "¥10,000"
    ],
    [
     "6000<ruby>円<rt>えん</rt></ruby>",
     "¥6,000"
    ],
    [
     "160000÷20です。",
     "Divide 160,000 by 20."
    ]
   ],
   [
    [
     "RevPARが5000<ruby>円<rt>えん</rt></ruby>で<ruby>稼働<rt>かどう</rt></ruby><ruby>率<rt>りつ</rt></ruby>50％。ADRは？",
     "RevPAR is ¥5,000 at 50% occupancy. Find ADR. Which option fits?"
    ],
    [
     "10000<ruby>円<rt>えん</rt></ruby>",
     "¥10,000"
    ],
    [
     "6000<ruby>円<rt>えん</rt></ruby>",
     "¥6,000"
    ],
    [
     "8000<ruby>円<rt>えん</rt></ruby>",
     "¥8,000"
    ],
    [
     "5000÷0.5です。",
     "Divide 5,000 by 0.5."
    ]
   ],
   [
    [
     "この<ruby>観光<rt>かんこう</rt></ruby><ruby>地<rt>ち</rt></ruby>では<ruby>大型<rt>おおがた</rt></ruby><ruby>連休<rt>れんきゅう</rt></ruby>に<ruby>毎年<rt>まいとし</rt></ruby><ruby>予約<rt>よやく</rt></ruby>が<ruby>集中<rt>しゅうちゅう</rt></ruby>します。この<ruby>時期<rt>じき</rt></ruby>は？",
     "Bookings peak every year during long holidays. What is that period called?"
    ],
    [
     "オンシーズン",
     "Peak season"
    ],
    [
     "オフシーズン",
     "Low season"
    ],
    [
     "レベニューマネジメント",
     "Revenue management"
    ],
    [
     "<ruby>稼働<rt>かどう</rt></ruby><ruby>率<rt>りつ</rt></ruby>が<ruby>高く<rt>たかく</rt></ruby>なりやすい<ruby>時期<rt>じき</rt></ruby>です。",
     "Occupancy tends to rise in this period."
    ]
   ],
   [
    [
     "<ruby>毎年<rt>まいとし</rt></ruby><ruby>観光<rt>かんこう</rt></ruby><ruby>客<rt>きゃく</rt></ruby>が<ruby>少なく<rt>すくなく</rt></ruby>、<ruby>空室<rt>くうしつ</rt></ruby>が<ruby>多い<rt>おおい</rt></ruby><ruby>時期<rt>じき</rt></ruby>を<ruby>何と<rt>なんと</rt></ruby>いいますか。",
     "What is the period with regularly low demand and many vacancies called?"
    ],
    [
     "オフシーズン",
     "Low season"
    ],
    [
     "レベニューマネジメント",
     "Revenue management"
    ],
    [
     "オンシーズン",
     "Peak season"
    ],
    [
     "<ruby>閑散<rt>かんさん</rt></ruby><ruby>期<rt>き</rt></ruby>には<ruby>需要<rt>じゅよう</rt></ruby>に<ruby>合う<rt>あう</rt></ruby>プランを<ruby>考え<rt>かんがえ</rt></ruby>ます。",
     "Plan offers suited to quieter months."
    ]
   ],
   [
    [
     "<ruby>過去<rt>かこ</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>を<ruby>調べ<rt>しらべ</rt></ruby>て、<ruby>繁忙<rt>はんぼう</rt></ruby><ruby>期<rt>き</rt></ruby>と<ruby>閑散<rt>かんさん</rt></ruby><ruby>期<rt>き</rt></ruby>の<ruby>料金<rt>りょうきん</rt></ruby>を<ruby>決め<rt>きめ</rt></ruby>、<ruby>利益<rt>りえき</rt></ruby>を<ruby>増やす<rt>ふやす</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>は？",
     "Which strategy uses booking history to set seasonal rates and improve profit?"
    ],
    [
     "レベニューマネジメント",
     "Revenue management"
    ],
    [
     "オンシーズン",
     "Peak season"
    ],
    [
     "オフシーズン",
     "Low season"
    ],
    [
     "<ruby>今日<rt>きょう</rt></ruby>の<ruby>空室<rt>くうしつ</rt></ruby>は<ruby>明日<rt>あす</rt></ruby>の<ruby>在庫<rt>ざいこ</rt></ruby>にできません。",
     "An unsold room tonight cannot be carried over to tomorrow."
    ]
   ],
   [
    [
     "「<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>な<ruby>部屋<rt>へや</rt></ruby>のうち<ruby>売れ<rt>うれ</rt></ruby>た<ruby>部屋<rt>へや</rt></ruby>の<ruby>割合<rt>わりあい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The share of available rooms sold”?"
    ],
    [
     "<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>",
     "Occupancy rate"
    ],
    [
     "<ruby>売上<rt>うりあげ</rt></ruby>",
     "Revenue"
    ],
    [
     "<ruby>単価<rt>たんか</rt></ruby>",
     "Unit price"
    ],
    [
     "<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>は「<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>な<ruby>部屋<rt>へや</rt></ruby>のうち<ruby>売れ<rt>うれ</rt></ruby>た<ruby>部屋<rt>へや</rt></ruby>の<ruby>割合<rt>わりあい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Occupancy rate — The share of available rooms sold."
    ]
   ],
   [
    [
     "「<ruby>経費<rt>けいひ</rt></ruby>を<ruby>引く<rt>ひく</rt></ruby><ruby>前<rt>まえ</rt></ruby>の<ruby>販売<rt>はんばい</rt></ruby><ruby>金額<rt>きんがく</rt></ruby>の<ruby>合計<rt>ごうけい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Total sales before costs are deducted”?"
    ],
    [
     "<ruby>売上<rt>うりあげ</rt></ruby>",
     "Revenue"
    ],
    [
     "<ruby>平均<rt>へいきん</rt></ruby>",
     "Average"
    ],
    [
     "<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>",
     "Available for sale"
    ],
    [
     "<ruby>売上<rt>うりあげ</rt></ruby>は「<ruby>経費<rt>けいひ</rt></ruby>を<ruby>引く<rt>ひく</rt></ruby><ruby>前<rt>まえ</rt></ruby>の<ruby>販売<rt>はんばい</rt></ruby><ruby>金額<rt>きんがく</rt></ruby>の<ruby>合計<rt>ごうけい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Revenue — Total sales before costs are deducted."
    ]
   ],
   [
    [
     "「<ruby>合計<rt>ごうけい</rt></ruby>を<ruby>個数<rt>こすう</rt></ruby>で<ruby>割っ<rt>わっ</rt></ruby>た<ruby>値<rt>あたい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The total divided by the number of items”?"
    ],
    [
     "<ruby>平均<rt>へいきん</rt></ruby>",
     "Average"
    ],
    [
     "<ruby>単価<rt>たんか</rt></ruby>",
     "Unit price"
    ],
    [
     "<ruby>収益<rt>しゅうえき</rt></ruby>",
     "Earnings"
    ],
    [
     "<ruby>平均<rt>へいきん</rt></ruby>は「<ruby>合計<rt>ごうけい</rt></ruby>を<ruby>個数<rt>こすう</rt></ruby>で<ruby>割っ<rt>わっ</rt></ruby>た<ruby>値<rt>あたい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Average — The total divided by the number of items."
    ]
   ],
   [
    [
     "「<ruby>一つ<rt>ひとつ</rt></ruby>あたりの<ruby>値段<rt>ねだん</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Price per unit”?"
    ],
    [
     "<ruby>単価<rt>たんか</rt></ruby>",
     "Unit price"
    ],
    [
     "<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>",
     "Available for sale"
    ],
    [
     "<ruby>利益<rt>りえき</rt></ruby>",
     "Profit"
    ],
    [
     "<ruby>単価<rt>たんか</rt></ruby>は「<ruby>一つ<rt>ひとつ</rt></ruby>あたりの<ruby>値段<rt>ねだん</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Unit price — Price per unit."
    ]
   ],
   [
    [
     "「<ruby>お客様<rt>おきゃくさま</rt></ruby>に<ruby>売る<rt>うる</rt></ruby>ことができる<ruby>状態<rt>じょうたい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Ready to be offered for sale”?"
    ],
    [
     "<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>",
     "Available for sale"
    ],
    [
     "<ruby>収益<rt>しゅうえき</rt></ruby>",
     "Earnings"
    ],
    [
     "<ruby>予測<rt>よそく</rt></ruby>",
     "Forecast"
    ],
    [
     "<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>は「<ruby>お客様<rt>おきゃくさま</rt></ruby>に<ruby>売る<rt>うる</rt></ruby>ことができる<ruby>状態<rt>じょうたい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Available for sale — Ready to be offered for sale."
    ]
   ],
   [
    [
     "「<ruby>宿泊<rt>しゅくはく</rt></ruby>やサービスで<ruby>得る<rt>える</rt></ruby><ruby>収入<rt>しゅうにゅう</rt></ruby>を<ruby>広く<rt>ひろく</rt></ruby><ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A broad term for income earned from stays and services”?"
    ],
    [
     "<ruby>収益<rt>しゅうえき</rt></ruby>",
     "Earnings"
    ],
    [
     "<ruby>利益<rt>りえき</rt></ruby>",
     "Profit"
    ],
    [
     "オールインクルーシブ",
     "All-inclusive"
    ],
    [
     "<ruby>収益<rt>しゅうえき</rt></ruby>は「<ruby>宿泊<rt>しゅくはく</rt></ruby>やサービスで<ruby>得る<rt>える</rt></ruby><ruby>収入<rt>しゅうにゅう</rt></ruby>を<ruby>広く<rt>ひろく</rt></ruby><ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Earnings — A broad term for income earned from stays and services."
    ]
   ],
   [
    [
     "「<ruby>収益<rt>しゅうえき</rt></ruby>から<ruby>費用<rt>ひよう</rt></ruby>を<ruby>引い<rt>ひい</rt></ruby>て<ruby>残る<rt>のこる</rt></ruby><ruby>金額<rt>きんがく</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “What remains after subtracting costs from income”?"
    ],
    [
     "<ruby>利益<rt>りえき</rt></ruby>",
     "Profit"
    ],
    [
     "<ruby>予測<rt>よそく</rt></ruby>",
     "Forecast"
    ],
    [
     "リピーター",
     "Repeat guest"
    ],
    [
     "<ruby>利益<rt>りえき</rt></ruby>は「<ruby>収益<rt>しゅうえき</rt></ruby>から<ruby>費用<rt>ひよう</rt></ruby>を<ruby>引い<rt>ひい</rt></ruby>て<ruby>残る<rt>のこる</rt></ruby><ruby>金額<rt>きんがく</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Profit — What remains after subtracting costs from income."
    ]
   ],
   [
    [
     "「<ruby>過去<rt>かこ</rt></ruby>の<ruby>実績<rt>じっせき</rt></ruby>から<ruby>今<rt>いま</rt></ruby><ruby>後<rt>あと</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby><ruby>数<rt>すう</rt></ruby>などを<ruby>考える<rt>かんがえる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Estimating future bookings from past performance”?"
    ],
    [
     "<ruby>予測<rt>よそく</rt></ruby>",
     "Forecast"
    ],
    [
     "オールインクルーシブ",
     "All-inclusive"
    ],
    [
     "オンシーズン",
     "Peak season"
    ],
    [
     "<ruby>予測<rt>よそく</rt></ruby>は「<ruby>過去<rt>かこ</rt></ruby>の<ruby>実績<rt>じっせき</rt></ruby>から<ruby>今<rt>いま</rt></ruby><ruby>後<rt>あと</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby><ruby>数<rt>すう</rt></ruby>などを<ruby>考える<rt>かんがえる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Forecast — Estimating future bookings from past performance."
    ]
   ],
   [
    [
     "「<ruby>食事<rt>しょくじ</rt></ruby>や<ruby>飲み物<rt>のみもの</rt></ruby>、<ruby>体験<rt>たいけん</rt></ruby>などもまとめて<ruby>料金<rt>りょうきん</rt></ruby>に<ruby>含む<rt>ふくむ</rt></ruby>プラン」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A package covering food, drinks and activities in the rate”?"
    ],
    [
     "オールインクルーシブ",
     "All-inclusive"
    ],
    [
     "リピーター",
     "Repeat guest"
    ],
    [
     "オフシーズン",
     "Low season"
    ],
    [
     "オールインクルーシブは「<ruby>食事<rt>しょくじ</rt></ruby>や<ruby>飲み物<rt>のみもの</rt></ruby>、<ruby>体験<rt>たいけん</rt></ruby>などもまとめて<ruby>料金<rt>りょうきん</rt></ruby>に<ruby>含む<rt>ふくむ</rt></ruby>プラン」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "All-inclusive — A package covering food, drinks and activities in the rate."
    ]
   ],
   [
    [
     "「<ruby>同じ<rt>おなじ</rt></ruby><ruby>施設<rt>しせつ</rt></ruby>を<ruby>何度も<rt>なんども</rt></ruby><ruby>利用<rt>りよう</rt></ruby>する<ruby>お客様<rt>おきゃくさま</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A customer who returns to the same property”?"
    ],
    [
     "リピーター",
     "Repeat guest"
    ],
    [
     "オンシーズン",
     "Peak season"
    ],
    [
     "<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>",
     "Occupancy rate"
    ],
    [
     "リピーターは「<ruby>同じ<rt>おなじ</rt></ruby><ruby>施設<rt>しせつ</rt></ruby>を<ruby>何度も<rt>なんども</rt></ruby><ruby>利用<rt>りよう</rt></ruby>する<ruby>お客様<rt>おきゃくさま</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Repeat guest — A customer who returns to the same property."
    ]
   ],
   [
    [
     "「<ruby>毎年<rt>まいとし</rt></ruby><ruby>予約<rt>よやく</rt></ruby>が<ruby>集中<rt>しゅうちゅう</rt></ruby>する<ruby>忙しい<rt>いそがしい</rt></ruby><ruby>時期<rt>じき</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The busy time of year when bookings concentrate”?"
    ],
    [
     "オンシーズン",
     "Peak season"
    ],
    [
     "オフシーズン",
     "Low season"
    ],
    [
     "<ruby>売上<rt>うりあげ</rt></ruby>",
     "Revenue"
    ],
    [
     "オンシーズンは「<ruby>毎年<rt>まいとし</rt></ruby><ruby>予約<rt>よやく</rt></ruby>が<ruby>集中<rt>しゅうちゅう</rt></ruby>する<ruby>忙しい<rt>いそがしい</rt></ruby><ruby>時期<rt>じき</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Peak season — The busy time of year when bookings concentrate."
    ]
   ],
   [
    [
     "「<ruby>例年<rt>れいねん</rt></ruby><ruby>観光<rt>かんこう</rt></ruby><ruby>客<rt>きゃく</rt></ruby>が<ruby>少なく<rt>すくなく</rt></ruby>なる<ruby>時期<rt>じき</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The time of year with fewer visitors than usual”?"
    ],
    [
     "オフシーズン",
     "Low season"
    ],
    [
     "<ruby>客室稼働率<rt>きゃくしつかどうりつ</rt></ruby>",
     "Occupancy rate"
    ],
    [
     "<ruby>平均<rt>へいきん</rt></ruby>",
     "Average"
    ],
    [
     "オフシーズンは「<ruby>例年<rt>れいねん</rt></ruby><ruby>観光<rt>かんこう</rt></ruby><ruby>客<rt>きゃく</rt></ruby>が<ruby>少なく<rt>すくなく</rt></ruby>なる<ruby>時期<rt>じき</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Low season — The time of year with fewer visitors than usual."
    ]
   ]
  ],
  "base": 6,
  "terms": 15
 },
 {
  "title": [
   "<ruby>広報<rt>こうほう</rt></ruby>とSNS",
   "Websites & social media"
  ],
  "p": "30–35",
  "v": [
   [
    "<ruby>広報<rt>こうほう</rt></ruby>",
    "Public relations"
   ],
   [
    "<ruby>自社<rt>じしゃ</rt></ruby>",
    "Own company"
   ],
   [
    "<ruby>検索<rt>けんさく</rt></ruby>",
    "Search"
   ],
   [
    "<ruby>投稿<rt>とうこう</rt></ruby>",
    "Post"
   ],
   [
    "<ruby>更新<rt>こうしん</rt></ruby>",
    "Update"
   ],
   [
    "<ruby>地域<rt>ちいき</rt></ruby>",
    "Local area"
   ],
   [
    "<ruby>口コミ<rt>くちこみ</rt></ruby>",
    "Review"
   ],
   [
    "<ruby>分析<rt>ぶんせき</rt></ruby>",
    "Analysis"
   ],
   [
    "<ruby>改善<rt>かいぜん</rt></ruby>",
    "Improvement"
   ],
   [
    "ステークホルダー",
    "Stakeholders"
   ]
  ],
  "q": [
   [
    [
     "<ruby>公式<rt>こうしき</rt></ruby>サイトには「<ruby>送迎<rt>そうげい</rt></ruby>は<ruby>午後<rt>ごご</rt></ruby><ruby>5時<rt>ごじ</rt></ruby>」とありますが、<ruby>今月<rt>こんげつ</rt></ruby>から<ruby>午後<rt>ごご</rt></ruby><ruby>4時<rt>よじ</rt></ruby>に<ruby>変わり<rt>かわり</rt></ruby>ました。まず<ruby>何を<rt>なにを</rt></ruby>しますか。",
     "The website says the shuttle runs at 5 pm. It changed to 4 pm this month. What comes first?"
    ],
    [
     "<ruby>時刻<rt>じこく</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>してすぐ<ruby>更新<rt>こうしん</rt></ruby>する",
     "Verify and update the time now"
    ],
    [
     "<ruby>次<rt>つぎ</rt></ruby>の<ruby>季節<rt>きせつ</rt></ruby>まで<ruby>待つ<rt>まつ</rt></ruby>",
     "Wait until next season"
    ],
    [
     "<ruby>写真<rt>しゃしん</rt></ruby>だけ<ruby>変える<rt>かえる</rt></ruby>",
     "Change photos only"
    ],
    [
     "<ruby>料金<rt>りょうきん</rt></ruby>、<ruby>設備<rt>せつび</rt></ruby>、<ruby>地図<rt>ちず</rt></ruby>、<ruby>交通<rt>こうつう</rt></ruby><ruby>案内<rt>あんない</rt></ruby>は<ruby>新しく<rt>あたらしく</rt></ruby><ruby>正しい<rt>ただしい</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>を<ruby>見つけ<rt>みつけ</rt></ruby>やすくします。",
     "Keep prices, facilities, maps and access information current and easy to find."
    ]
   ],
   [
    [
     "<ruby>自社<rt>じしゃ</rt></ruby>サイトに<ruby>予約<rt>よやく</rt></ruby>システムを<ruby>入れる<rt>いれる</rt></ruby><ruby>利点<rt>りてん</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか。",
     "Why add direct booking to the hotel website?"
    ],
    [
     "<ruby>旅行会社<rt>りょこうがいしゃ</rt></ruby>への<ruby>手数料<rt>てすうりょう</rt></ruby>を<ruby>減らせる<rt>へらせる</rt></ruby>",
     "It can reduce agency commissions"
    ],
    [
     "<ruby>必ず<rt>かならず</rt></ruby><ruby>満室<rt>まんしつ</rt></ruby>になる",
     "It guarantees a full house"
    ],
    [
     "<ruby>電話<rt>でんわ</rt></ruby>だけで<ruby>予約<rt>よやく</rt></ruby>できる",
     "Bookings become phone-only"
    ],
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>自分<rt>じぶん</rt></ruby>で<ruby>空室<rt>くうしつ</rt></ruby>を<ruby>調べ<rt>しらべ</rt></ruby>て<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>予約<rt>よやく</rt></ruby>できます。",
     "Guests can check availability and book directly."
    ]
   ],
   [
    [
     "<ruby>検索<rt>けんさく</rt></ruby><ruby>結果<rt>けっか</rt></ruby>で<ruby>見つけ<rt>みつけ</rt></ruby>やすくする<ruby>工夫<rt>くふう</rt></ruby>はどれですか。",
     "What improves visibility in search results?"
    ],
    [
     "<ruby>適切<rt>てきせつ</rt></ruby>なキーワードと<ruby>役立つ<rt>やくだつ</rt></ruby><ruby>記事<rt>きじ</rt></ruby>",
     "Relevant keywords and useful articles"
    ],
    [
     "<ruby>同じ<rt>おなじ</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>だけを<ruby>並べる<rt>ならべる</rt></ruby>",
     "Repeat just one word"
    ],
    [
     "<ruby>場所<rt>ばしょ</rt></ruby>を<ruby>隠す<rt>かくす</rt></ruby>",
     "Hide the location"
    ],
    [
     "<ruby>検索<rt>けんさく</rt></ruby>エンジン<ruby>最適<rt>さいてき</rt></ruby><ruby>化<rt>か</rt></ruby>をSEOといいます。<ruby>内容<rt>ないよう</rt></ruby>の<ruby>質<rt>しつ</rt></ruby>も<ruby>大切<rt>たいせつ</rt></ruby>です。",
     "Search engine optimization is SEO. Content quality matters too."
    ]
   ],
   [
    [
     "<ruby>地域<rt>ちいき</rt></ruby>と<ruby>協力<rt>きょうりょく</rt></ruby>してSNSで<ruby>広報<rt>こうほう</rt></ruby>します。<ruby>良い<rt>よい</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>はどれですか。",
     "How can a hotel promote the area with local partners on social media?"
    ],
    [
     "<ruby>観光<rt>かんこう</rt></ruby><ruby>協会<rt>きょうかい</rt></ruby>と<ruby>行事<rt>ぎょうじ</rt></ruby>を<ruby>紹介<rt>しょうかい</rt></ruby>する",
     "Promote events with the tourism association"
    ],
    [
     "<ruby>許可<rt>きょか</rt></ruby>なく<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>者<rt>しゃ</rt></ruby>の<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby>",
     "Use guest photos without permission"
    ],
    [
     "<ruby>質問<rt>しつもん</rt></ruby>に<ruby>答え<rt>こたえ</rt></ruby>ない",
     "Ignore questions"
    ],
    [
     "<ruby>定期<rt>ていき</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>投稿<rt>とうこう</rt></ruby>し、コメントには<ruby>早く<rt>はやく</rt></ruby><ruby>答え<rt>こたえ</rt></ruby>ます。<ruby>写真<rt>しゃしん</rt></ruby>の<ruby>利用<rt>りよう</rt></ruby>は<ruby>許可<rt>きょか</rt></ruby>を<ruby>取り<rt>とり</rt></ruby>ます。",
     "Post regularly, respond promptly and obtain permission to reuse photos."
    ]
   ],
   [
    [
     "<ruby>投稿<rt>とうこう</rt></ruby>の<ruby>効果<rt>こうか</rt></ruby>を<ruby>知る<rt>しる</rt></ruby>にはどうしますか。",
     "How can you assess the impact of posts?"
    ],
    [
     "<ruby>反応<rt>はんのう</rt></ruby>や<ruby>口コミ<rt>くちこみ</rt></ruby>を<ruby>分析<rt>ぶんせき</rt></ruby>する",
     "Analyze reactions and reviews"
    ],
    [
     "<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>の<ruby>好み<rt>このみ</rt></ruby>だけで<ruby>決める<rt>きめる</rt></ruby>",
     "Use only staff preferences"
    ],
    [
     "<ruby>毎回<rt>まいかい</rt></ruby><ruby>記録<rt>きろく</rt></ruby>を<ruby>消す<rt>けす</rt></ruby>",
     "Delete records each time"
    ],
    [
     "<ruby>反応<rt>はんのう</rt></ruby>を<ruby>比べ<rt>くらべ</rt></ruby>、<ruby>投稿<rt>とうこう</rt></ruby>の<ruby>時間<rt>じかん</rt></ruby>や<ruby>内容<rt>ないよう</rt></ruby>、サービスを<ruby>改善<rt>かいぜん</rt></ruby>します。",
     "Compare feedback to improve timing, content and service."
    ]
   ],
   [
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>の<ruby>投稿<rt>とうこう</rt></ruby>を<ruby>集める<rt>あつめる</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>はどれですか。",
     "How can you invite guest posts?"
    ],
    [
     "<ruby>共通<rt>きょうつう</rt></ruby>のハッシュタグを<ruby>案内<rt>あんない</rt></ruby>する",
     "Suggest a shared hashtag"
    ],
    [
     "<ruby>自分<rt>じぶん</rt></ruby>で<ruby>客<rt>きゃく</rt></ruby>のふりをする",
     "Pretend to be a guest"
    ],
    [
     "<ruby>口コミ<rt>くちこみ</rt></ruby>を<ruby>禁止<rt>きんし</rt></ruby>する",
     "Ban reviews"
    ],
    [
     "<ruby>参加<rt>さんか</rt></ruby>しやすい<ruby>企画<rt>きかく</rt></ruby>で<ruby>感想<rt>かんそう</rt></ruby>を<ruby>集め<rt>あつめ</rt></ruby>、<ruby>次<rt>つぎ</rt></ruby>の<ruby>広報<rt>こうほう</rt></ruby>に<ruby>生かし<rt>いかし</rt></ruby>ます。",
     "Make participation easy and learn from comments for future campaigns."
    ]
   ],
   [
    [
     "<ruby>深夜<rt>しんや</rt></ruby>でも<ruby>空室<rt>くうしつ</rt></ruby>を<ruby>見<rt>み</rt></ruby>て、その<ruby>場<rt>ば</rt></ruby>で<ruby>予約<rt>よやく</rt></ruby>を<ruby>確定<rt>かくてい</rt></ruby>したいです。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Visitors want to check availability and confirm online even at midnight. Which option fits?"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>システム",
     "Booking system"
    ],
    [
     "<ruby>検索<rt>けんさく</rt></ruby>エンジン<ruby>最適<rt>さいてき</rt></ruby><ruby>化<rt>か</rt></ruby>",
     "Search engine optimization"
    ],
    [
     "サイトの<ruby>更新<rt>こうしん</rt></ruby>",
     "Site update"
    ],
    [
     "<ruby>受付<rt>うけつけ</rt></ruby><ruby>時間<rt>じかん</rt></ruby><ruby>外<rt>そと</rt></ruby>にも<ruby>予約<rt>よやく</rt></ruby>できます。",
     "Online booking works outside desk hours."
    ]
   ],
   [
    [
     "「<ruby>駅前<rt>えきまえ</rt></ruby>の<ruby>旅館<rt>りょかん</rt></ruby>」で<ruby>検索<rt>けんさく</rt></ruby>した<ruby>人<rt>ひと</rt></ruby>にページを<ruby>見つけ<rt>みつけ</rt></ruby>てもらいたいです。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You want people searching for inns near the station to find your page. Which option fits?"
    ],
    [
     "<ruby>検索<rt>けんさく</rt></ruby>エンジン<ruby>最適<rt>さいてき</rt></ruby><ruby>化<rt>か</rt></ruby>",
     "Search engine optimization"
    ],
    [
     "サイトの<ruby>更新<rt>こうしん</rt></ruby>",
     "Site update"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>システム",
     "Booking system"
    ],
    [
     "<ruby>場所<rt>ばしょ</rt></ruby>に<ruby>合う<rt>あう</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>を<ruby>自然<rt>しぜん</rt></ruby>に<ruby>使い<rt>つかい</rt></ruby>ます。",
     "Use relevant local terms naturally."
    ]
   ],
   [
    [
     "<ruby>先月<rt>せんげつ</rt></ruby>で<ruby>終わっ<rt>おわっ</rt></ruby>た<ruby>割引<rt>わりびき</rt></ruby>がまだトップページに<ruby>出<rt>で</rt></ruby>ています。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Last month’s expired discount is still on the homepage. Which option fits?"
    ],
    [
     "サイトの<ruby>更新<rt>こうしん</rt></ruby>",
     "Site update"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>システム",
     "Booking system"
    ],
    [
     "<ruby>検索<rt>けんさく</rt></ruby>エンジン<ruby>最適<rt>さいてき</rt></ruby><ruby>化<rt>か</rt></ruby>",
     "Search engine optimization"
    ],
    [
     "<ruby>古い<rt>ふるい</rt></ruby><ruby>案内<rt>あんない</rt></ruby>を<ruby>直し<rt>なおし</rt></ruby>て<ruby>誤解<rt>ごかい</rt></ruby>を<ruby>防ぎ<rt>ふせぎ</rt></ruby>ます。",
     "Remove stale information to avoid confusion."
    ]
   ],
   [
    [
     "<ruby>商店<rt>しょうてん</rt></ruby><ruby>街<rt>がい</rt></ruby>と<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>祭り<rt>まつり</rt></ruby>を<ruby>紹介<rt>しょうかい</rt></ruby>し、お<ruby>互い<rt>たがい</rt></ruby>のアカウントを<ruby>紹介<rt>しょうかい</rt></ruby>します。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You and local shops tag each other to promote a festival. Which option fits?"
    ],
    [
     "<ruby>地域<rt>ちいき</rt></ruby>との<ruby>協力<rt>きょうりょく</rt></ruby>",
     "Local partnership"
    ],
    [
     "<ruby>効果<rt>こうか</rt></ruby>の<ruby>分析<rt>ぶんせき</rt></ruby>",
     "Performance analysis"
    ],
    [
     "コメントへの<ruby>返信<rt>へんしん</rt></ruby>",
     "Replying to comments"
    ],
    [
     "<ruby>地域<rt>ちいき</rt></ruby><ruby>全体<rt>ぜんたい</rt></ruby>の<ruby>魅力<rt>みりょく</rt></ruby>を<ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "Joint promotion showcases the whole area."
    ]
   ],
   [
    [
     "<ruby>朝<rt>あさ</rt></ruby>と<ruby>夜<rt>よる</rt></ruby>の<ruby>投稿<rt>とうこう</rt></ruby>で<ruby>予約<rt>よやく</rt></ruby>ページを<ruby>開い<rt>ひらい</rt></ruby>た<ruby>人数<rt>にんずう</rt></ruby>を<ruby>比べ<rt>くらべ</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Compare booking-page visits from morning and evening posts. Which option fits?"
    ],
    [
     "<ruby>効果<rt>こうか</rt></ruby>の<ruby>分析<rt>ぶんせき</rt></ruby>",
     "Performance analysis"
    ],
    [
     "コメントへの<ruby>返信<rt>へんしん</rt></ruby>",
     "Replying to comments"
    ],
    [
     "<ruby>地域<rt>ちいき</rt></ruby>との<ruby>協力<rt>きょうりょく</rt></ruby>",
     "Local partnership"
    ],
    [
     "<ruby>次<rt>つぎ</rt></ruby>の<ruby>投稿<rt>とうこう</rt></ruby><ruby>時間<rt>じかん</rt></ruby>を<ruby>決める<rt>きめる</rt></ruby><ruby>材料<rt>ざいりょう</rt></ruby>です。",
     "This informs future posting times."
    ]
   ],
   [
    [
     "<ruby>写真<rt>しゃしん</rt></ruby>の<ruby>下<rt>した</rt></ruby>に「<ruby>駅<rt>えき</rt></ruby>から<ruby>歩け<rt>あるけ</rt></ruby>ますか」と<ruby>質問<rt>しつもん</rt></ruby>が<ruby>来ま<rt>きま</rt></ruby>した。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Someone asks under a photo whether they can walk from the station. Which option fits?"
    ],
    [
     "コメントへの<ruby>返信<rt>へんしん</rt></ruby>",
     "Replying to comments"
    ],
    [
     "<ruby>地域<rt>ちいき</rt></ruby>との<ruby>協力<rt>きょうりょく</rt></ruby>",
     "Local partnership"
    ],
    [
     "<ruby>効果<rt>こうか</rt></ruby>の<ruby>分析<rt>ぶんせき</rt></ruby>",
     "Performance analysis"
    ],
    [
     "<ruby>正確<rt>せいかく</rt></ruby>な<ruby>道順<rt>みちじゅん</rt></ruby>を<ruby>早め<rt>はやめ</rt></ruby>に<ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "Respond promptly with accurate directions."
    ]
   ],
   [
    [
     "<ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>、<ruby>取引先<rt>とりひきさき</rt></ruby>、<ruby>株主<rt>かぶぬし</rt></ruby>、<ruby>従業<rt>じゅうぎょう</rt></ruby><ruby>員<rt>いん</rt></ruby>、<ruby>住民<rt>じゅうみん</rt></ruby>をまとめて<ruby>何と<rt>なんと</rt></ruby>いいますか。",
     "What term covers travelers, partners, shareholders, employees and residents?"
    ],
    [
     "ステークホルダー",
     "Stakeholders"
    ],
    [
     "<ruby>自社<rt>じしゃ</rt></ruby>の<ruby>強み<rt>つよみ</rt></ruby>",
     "Hotel strengths"
    ],
    [
     "<ruby>口コミ<rt>くちこみ</rt></ruby>",
     "Guest reviews"
    ],
    [
     "<ruby>広報<rt>こうほう</rt></ruby>は<ruby>関係<rt>かんけい</rt></ruby>する<ruby>人<rt>ひと</rt></ruby>たちとの<ruby>信頼<rt>しんらい</rt></ruby>を<ruby>育て<rt>そだて</rt></ruby>ます。",
     "Public relations builds trust with these groups."
    ]
   ],
   [
    [
     "<ruby>周り<rt>まわり</rt></ruby>の<ruby>宿<rt>やど</rt></ruby>にはない<ruby>貸切<rt>かしきり</rt></ruby><ruby>温泉<rt>おんせん</rt></ruby>を<ruby>紹介<rt>しょうかい</rt></ruby>します。<ruby>何を<rt>なにを</rt></ruby><ruby>伝え<rt>つたえ</rt></ruby>ていますか。",
     "You advertise private baths that nearby inns lack. What are you highlighting?"
    ],
    [
     "<ruby>自社<rt>じしゃ</rt></ruby>の<ruby>強み<rt>つよみ</rt></ruby>",
     "Hotel strengths"
    ],
    [
     "<ruby>口コミ<rt>くちこみ</rt></ruby>",
     "Guest reviews"
    ],
    [
     "ステークホルダー",
     "Stakeholders"
    ],
    [
     "<ruby>他<rt>ほか</rt></ruby>の<ruby>施設<rt>しせつ</rt></ruby>との<ruby>違い<rt>ちがい</rt></ruby>が<ruby>宿<rt>やど</rt></ruby>を<ruby>選ぶ<rt>えらぶ</rt></ruby><ruby>理由<rt>りゆう</rt></ruby>になります。",
     "A distinctive feature gives guests a reason to book."
    ]
   ],
   [
    [
     "「<ruby>清掃<rt>せいそう</rt></ruby>が<ruby>丁寧<rt>ていねい</rt></ruby>でした」と<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>後<rt>あと</rt></ruby>に<ruby>旅行<rt>りょこう</rt></ruby>サイトへ<ruby>書か<rt>かか</rt></ruby>れました。これは<ruby>何<rt>なん</rt></ruby>ですか。",
     "After checkout a traveler writes that the room was thoroughly cleaned. What is this?"
    ],
    [
     "<ruby>口コミ<rt>くちこみ</rt></ruby>",
     "Guest reviews"
    ],
    [
     "ステークホルダー",
     "Stakeholders"
    ],
    [
     "<ruby>自社<rt>じしゃ</rt></ruby>の<ruby>強み<rt>つよみ</rt></ruby>",
     "Hotel strengths"
    ],
    [
     "<ruby>他<rt>ほか</rt></ruby>の<ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>が<ruby>予約<rt>よやく</rt></ruby>する<ruby>時<rt>とき</rt></ruby>の<ruby>参考<rt>さんこう</rt></ruby>になります。",
     "Other travelers may use it when deciding where to book."
    ]
   ],
   [
    [
     "「<ruby>施設<rt>しせつ</rt></ruby>の<ruby>活動<rt>かつどう</rt></ruby>や<ruby>魅力<rt>みりょく</rt></ruby>を<ruby>外<rt>そと</rt></ruby>に<ruby>伝える<rt>つたえる</rt></ruby><ruby>仕事<rt>しごと</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Communicating the property’s activities and appeal to the public”?"
    ],
    [
     "<ruby>広報<rt>こうほう</rt></ruby>",
     "Public relations"
    ],
    [
     "<ruby>自社<rt>じしゃ</rt></ruby>",
     "Own company"
    ],
    [
     "<ruby>投稿<rt>とうこう</rt></ruby>",
     "Post"
    ],
    [
     "<ruby>広報<rt>こうほう</rt></ruby>は「<ruby>施設<rt>しせつ</rt></ruby>の<ruby>活動<rt>かつどう</rt></ruby>や<ruby>魅力<rt>みりょく</rt></ruby>を<ruby>外<rt>そと</rt></ruby>に<ruby>伝える<rt>つたえる</rt></ruby><ruby>仕事<rt>しごと</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Public relations — Communicating the property’s activities and appeal to the public."
    ]
   ],
   [
    [
     "「<ruby>自分<rt>じぶん</rt></ruby>が<ruby>働い<rt>はたらい</rt></ruby>ている<ruby>会社<rt>かいしゃ</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The company you work for”?"
    ],
    [
     "<ruby>自社<rt>じしゃ</rt></ruby>",
     "Own company"
    ],
    [
     "<ruby>検索<rt>けんさく</rt></ruby>",
     "Search"
    ],
    [
     "<ruby>更新<rt>こうしん</rt></ruby>",
     "Update"
    ],
    [
     "<ruby>自社<rt>じしゃ</rt></ruby>は「<ruby>自分<rt>じぶん</rt></ruby>が<ruby>働い<rt>はたらい</rt></ruby>ている<ruby>会社<rt>かいしゃ</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Own company — The company you work for."
    ]
   ],
   [
    [
     "「キーワードを<ruby>入力<rt>にゅうりょく</rt></ruby>して<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>探す<rt>さがす</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Entering keywords to find information”?"
    ],
    [
     "<ruby>検索<rt>けんさく</rt></ruby>",
     "Search"
    ],
    [
     "<ruby>投稿<rt>とうこう</rt></ruby>",
     "Post"
    ],
    [
     "<ruby>地域<rt>ちいき</rt></ruby>",
     "Local area"
    ],
    [
     "<ruby>検索<rt>けんさく</rt></ruby>は「キーワードを<ruby>入力<rt>にゅうりょく</rt></ruby>して<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>探す<rt>さがす</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Search — Entering keywords to find information."
    ]
   ],
   [
    [
     "「SNSに<ruby>写真<rt>しゃしん</rt></ruby>や<ruby>文章<rt>ぶんしょう</rt></ruby>を<ruby>載せる<rt>のせる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Sharing photos or writing on social media”?"
    ],
    [
     "<ruby>投稿<rt>とうこう</rt></ruby>",
     "Post"
    ],
    [
     "<ruby>更新<rt>こうしん</rt></ruby>",
     "Update"
    ],
    [
     "<ruby>口コミ<rt>くちこみ</rt></ruby>",
     "Review"
    ],
    [
     "<ruby>投稿<rt>とうこう</rt></ruby>は「SNSに<ruby>写真<rt>しゃしん</rt></ruby>や<ruby>文章<rt>ぶんしょう</rt></ruby>を<ruby>載せる<rt>のせる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Post — Sharing photos or writing on social media."
    ]
   ],
   [
    [
     "「<ruby>古い<rt>ふるい</rt></ruby><ruby>営業時間<rt>えいぎょうじかん</rt></ruby>を<ruby>新しい<rt>あたらしい</rt></ruby><ruby>時間<rt>じかん</rt></ruby>に<ruby>直す<rt>なおす</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Replacing outdated hours with current ones”?"
    ],
    [
     "<ruby>更新<rt>こうしん</rt></ruby>",
     "Update"
    ],
    [
     "<ruby>地域<rt>ちいき</rt></ruby>",
     "Local area"
    ],
    [
     "<ruby>分析<rt>ぶんせき</rt></ruby>",
     "Analysis"
    ],
    [
     "<ruby>更新<rt>こうしん</rt></ruby>は「<ruby>古い<rt>ふるい</rt></ruby><ruby>営業時間<rt>えいぎょうじかん</rt></ruby>を<ruby>新しい<rt>あたらしい</rt></ruby><ruby>時間<rt>じかん</rt></ruby>に<ruby>直す<rt>なおす</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Update — Replacing outdated hours with current ones."
    ]
   ],
   [
    [
     "「ホテルと<ruby>周り<rt>まわり</rt></ruby>の<ruby>町<rt>まち</rt></ruby>を<ruby>含む<rt>ふくむ</rt></ruby><ruby>一定<rt>いってい</rt></ruby>の<ruby>範囲<rt>はんい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The area including the hotel and surrounding town”?"
    ],
    [
     "<ruby>地域<rt>ちいき</rt></ruby>",
     "Local area"
    ],
    [
     "<ruby>口コミ<rt>くちこみ</rt></ruby>",
     "Review"
    ],
    [
     "<ruby>改善<rt>かいぜん</rt></ruby>",
     "Improvement"
    ],
    [
     "<ruby>地域<rt>ちいき</rt></ruby>は「ホテルと<ruby>周り<rt>まわり</rt></ruby>の<ruby>町<rt>まち</rt></ruby>を<ruby>含む<rt>ふくむ</rt></ruby><ruby>一定<rt>いってい</rt></ruby>の<ruby>範囲<rt>はんい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Local area — The area including the hotel and surrounding town."
    ]
   ],
   [
    [
     "「<ruby>実際<rt>じっさい</rt></ruby>に<ruby>利用<rt>りよう</rt></ruby>した<ruby>人<rt>ひと</rt></ruby>が<ruby>伝える<rt>つたえる</rt></ruby><ruby>感想<rt>かんそう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Feedback shared by someone who used a service”?"
    ],
    [
     "<ruby>口コミ<rt>くちこみ</rt></ruby>",
     "Review"
    ],
    [
     "<ruby>分析<rt>ぶんせき</rt></ruby>",
     "Analysis"
    ],
    [
     "ステークホルダー",
     "Stakeholders"
    ],
    [
     "<ruby>口コミ<rt>くちこみ</rt></ruby>は「<ruby>実際<rt>じっさい</rt></ruby>に<ruby>利用<rt>りよう</rt></ruby>した<ruby>人<rt>ひと</rt></ruby>が<ruby>伝える<rt>つたえる</rt></ruby><ruby>感想<rt>かんそう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Review — Feedback shared by someone who used a service."
    ]
   ],
   [
    [
     "「<ruby>数字<rt>すうじ</rt></ruby>や<ruby>反応<rt>はんのう</rt></ruby>を<ruby>詳しく<rt>くわしく</rt></ruby><ruby>調べ<rt>しらべ</rt></ruby>、<ruby>理由<rt>りゆう</rt></ruby>を<ruby>考える<rt>かんがえる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Studying figures and reactions to understand causes”?"
    ],
    [
     "<ruby>分析<rt>ぶんせき</rt></ruby>",
     "Analysis"
    ],
    [
     "<ruby>改善<rt>かいぜん</rt></ruby>",
     "Improvement"
    ],
    [
     "<ruby>広報<rt>こうほう</rt></ruby>",
     "Public relations"
    ],
    [
     "<ruby>分析<rt>ぶんせき</rt></ruby>は「<ruby>数字<rt>すうじ</rt></ruby>や<ruby>反応<rt>はんのう</rt></ruby>を<ruby>詳しく<rt>くわしく</rt></ruby><ruby>調べ<rt>しらべ</rt></ruby>、<ruby>理由<rt>りゆう</rt></ruby>を<ruby>考える<rt>かんがえる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Analysis — Studying figures and reactions to understand causes."
    ]
   ],
   [
    [
     "「<ruby>分かり<rt>わかり</rt></ruby>にくい<ruby>案内<rt>あんない</rt></ruby>を<ruby>分かり<rt>わかり</rt></ruby>やすく<ruby>直す<rt>なおす</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Making unclear guidance easier to understand”?"
    ],
    [
     "<ruby>改善<rt>かいぜん</rt></ruby>",
     "Improvement"
    ],
    [
     "ステークホルダー",
     "Stakeholders"
    ],
    [
     "<ruby>自社<rt>じしゃ</rt></ruby>",
     "Own company"
    ],
    [
     "<ruby>改善<rt>かいぜん</rt></ruby>は「<ruby>分かり<rt>わかり</rt></ruby>にくい<ruby>案内<rt>あんない</rt></ruby>を<ruby>分かり<rt>わかり</rt></ruby>やすく<ruby>直す<rt>なおす</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Improvement — Making unclear guidance easier to understand."
    ]
   ],
   [
    [
     "「<ruby>宿<rt>やど</rt></ruby>の<ruby>活動<rt>かつどう</rt></ruby>と<ruby>関係<rt>かんけい</rt></ruby>のある<ruby>人<rt>ひと</rt></ruby>や<ruby>団体<rt>だんたい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “People or groups affected by the property’s activities”?"
    ],
    [
     "ステークホルダー",
     "Stakeholders"
    ],
    [
     "<ruby>広報<rt>こうほう</rt></ruby>",
     "Public relations"
    ],
    [
     "<ruby>検索<rt>けんさく</rt></ruby>",
     "Search"
    ],
    [
     "ステークホルダーは「<ruby>宿<rt>やど</rt></ruby>の<ruby>活動<rt>かつどう</rt></ruby>と<ruby>関係<rt>かんけい</rt></ruby>のある<ruby>人<rt>ひと</rt></ruby>や<ruby>団体<rt>だんたい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Stakeholders — People or groups affected by the property’s activities."
    ]
   ]
  ],
  "base": 6,
  "terms": 15
 },
 {
  "title": [
   "あいさつとおじぎ",
   "Greetings & bows"
  ],
  "p": "37–43",
  "v": [
   [
    "<ruby>接客<rt>せっきゃく</rt></ruby>",
    "Guest service"
   ],
   [
    "<ruby>会釈<rt>えしゃく</rt></ruby>",
    "Small bow"
   ],
   [
    "<ruby>普通礼<rt>ふつうれい</rt></ruby>",
    "Standard bow"
   ],
   [
    "<ruby>最敬礼<rt>さいけいれい</rt></ruby>",
    "Deep bow"
   ],
   [
    "<ruby>敬意<rt>けいい</rt></ruby>",
    "Respect"
   ],
   [
    "<ruby>背筋<rt>せすじ</rt></ruby>",
    "Back posture"
   ],
   [
    "<ruby>同僚<rt>どうりょう</rt></ruby>",
    "Colleague"
   ],
   [
    "お<ruby>見送り<rt>みおくり</rt></ruby>",
    "Seeing guests off"
   ]
  ],
  "q": [
   [
    [
     "<ruby>廊下<rt>ろうか</rt></ruby>で<ruby>お客様<rt>おきゃくさま</rt></ruby>と<ruby>すれ違い<rt>すれちがい</rt></ruby>ます。<ruby>立ち止まっ<rt>たちどまっ</rt></ruby>て<ruby>軽く<rt>かるく</rt></ruby>おじぎをします。どの<ruby>角度<rt>かくど</rt></ruby>ですか。",
     "You pause to give a light bow as a guest passes in the corridor. What angle fits?"
    ],
    [
     "<ruby>約<rt>やく</rt></ruby>15<ruby>度<rt>ど</rt></ruby>",
     "About 15°"
    ],
    [
     "<ruby>約<rt>やく</rt></ruby>30<ruby>度<rt>ど</rt></ruby>",
     "About 30°"
    ],
    [
     "<ruby>約<rt>やく</rt></ruby>45<ruby>度<rt>ど</rt></ruby>",
     "About 45°"
    ],
    [
     "<ruby>会釈<rt>えしゃく</rt></ruby>は<ruby>約<rt>やく</rt></ruby>15<ruby>度<rt>ど</rt></ruby>です。<ruby>食事中<rt>しょくじちゅう</rt></ruby>のテーブルに<ruby>近づく<rt>ちかづく</rt></ruby><ruby>時<rt>とき</rt></ruby>や<ruby>離れる<rt>はなれる</rt></ruby><ruby>時<rt>とき</rt></ruby>にも<ruby>使い<rt>つかい</rt></ruby>ます。",
     "A light bow is about 15°. Use it when approaching or leaving a dining table too."
    ]
   ],
   [
    [
     "<ruby>玄関<rt>げんかん</rt></ruby>で<ruby>お客様<rt>おきゃくさま</rt></ruby>をお<ruby>迎え<rt>むかえ</rt></ruby>します。<ruby>一般<rt>いっぱん</rt></ruby><ruby>的<rt>てき</rt></ruby>な<ruby>組み合わせ<rt>くみあわせ</rt></ruby>はどれですか。",
     "Which greeting and bow usually welcome arriving guests?"
    ],
    [
     "いらっしゃいませ・<ruby>普通礼<rt>ふつうれい</rt></ruby>",
     "Welcome and a standard bow"
    ],
    [
     "お<ruby>疲れ<rt>つかれ</rt></ruby><ruby>様<rt>さま</rt></ruby>です・<ruby>会釈<rt>えしゃく</rt></ruby>",
     "Thanks for your work and a nod"
    ],
    [
     "お<ruby>先に<rt>さきに</rt></ruby><ruby>失礼<rt>しつれい</rt></ruby>します・<ruby>最敬礼<rt>さいけいれい</rt></ruby>",
     "I’m leaving first and a deep bow"
    ],
    [
     "<ruby>笑顔<rt>えがお</rt></ruby>であいさつをしてから、<ruby>約<rt>やく</rt></ruby>30<ruby>度<rt>ど</rt></ruby>の<ruby>普通礼<rt>ふつうれい</rt></ruby>をします。",
     "Smile and greet, then bow about 30°."
    ]
   ],
   [
    [
     "<ruby>深く<rt>ふかく</rt></ruby>おわびする<ruby>時<rt>とき</rt></ruby>のおじぎはどれですか。",
     "Which bow accompanies a serious apology?"
    ],
    [
     "<ruby>最敬礼<rt>さいけいれい</rt></ruby>",
     "Deep bow"
    ],
    [
     "<ruby>会釈<rt>えしゃく</rt></ruby>",
     "Light bow"
    ],
    [
     "<ruby>軽く<rt>かるく</rt></ruby>うなずくだけ",
     "Just nod"
    ],
    [
     "「<ruby>申し訳<rt>もうしわけ</rt></ruby>ございません」と<ruby>伝え<rt>つたえ</rt></ruby>、<ruby>約<rt>やく</rt></ruby>45<ruby>度<rt>ど</rt></ruby>のおじぎをします。お<ruby>見送り<rt>みおくり</rt></ruby>でも<ruby>使い<rt>つかい</rt></ruby>ます。",
     "Say you are very sorry and bow about 45°. Also used for farewells."
    ]
   ],
   [
    [
     "<ruby>立っ<rt>たっ</rt></ruby>て<ruby>お客様<rt>おきゃくさま</rt></ruby>を<ruby>待つ<rt>まつ</rt></ruby><ruby>時<rt>とき</rt></ruby>の<ruby>姿勢<rt>しせい</rt></ruby>はどれですか。",
     "How should you stand while waiting for guests?"
    ],
    [
     "<ruby>背筋<rt>せすじ</rt></ruby>を<ruby>伸ばし<rt>のばし</rt></ruby>、あごを<ruby>軽く<rt>かるく</rt></ruby><ruby>引く<rt>ひく</rt></ruby>",
     "Stand straight with chin slightly tucked"
    ],
    [
     "<ruby>腕<rt>うで</rt></ruby>を<ruby>組む<rt>くむ</rt></ruby>",
     "Cross your arms"
    ],
    [
     "<ruby>片足<rt>かたあし</rt></ruby>に<ruby>体重<rt>たいじゅう</rt></ruby>をかける",
     "Lean on one leg"
    ],
    [
     "かかとをそろえ、<ruby>自然<rt>しぜん</rt></ruby>な<ruby>笑顔<rt>えがお</rt></ruby>で<ruby>待ち<rt>まち</rt></ruby>ます。",
     "Keep heels together and a natural smile."
    ]
   ],
   [
    [
     "<ruby>同僚<rt>どうりょう</rt></ruby>より<ruby>先に<rt>さきに</rt></ruby><ruby>仕事<rt>しごと</rt></ruby>を<ruby>終え<rt>おえ</rt></ruby>て<ruby>帰り<rt>かえり</rt></ruby>ます。<ruby>何と<rt>なんと</rt></ruby><ruby>言い<rt>いい</rt></ruby>ますか。",
     "You finish before your colleagues. What do you say as you leave?"
    ],
    [
     "お<ruby>先に<rt>さきに</rt></ruby><ruby>失礼<rt>しつれい</rt></ruby>します",
     "Excuse me for leaving first"
    ],
    [
     "いらっしゃいませ",
     "Welcome"
    ],
    [
     "<ruby>少々<rt>しょうしょう</rt></ruby>お<ruby>待ち<rt>まち</rt></ruby>ください",
     "Please wait a moment"
    ],
    [
     "<ruby>残る<rt>のこる</rt></ruby><ruby>人<rt>ひと</rt></ruby>は「お<ruby>疲れ<rt>つかれ</rt></ruby><ruby>様<rt>さま</rt></ruby>でした」と<ruby>答え<rt>こたえ</rt></ruby>ます。",
     "Those staying reply by thanking you for your work."
    ]
   ],
   [
    [
     "<ruby>確認<rt>かくにん</rt></ruby>のためお<ruby>待ち<rt>まち</rt></ruby>いただいた<ruby>後<rt>あと</rt></ruby>、<ruby>何と<rt>なんと</rt></ruby><ruby>言い<rt>いい</rt></ruby>ますか。",
     "What do you say after keeping someone waiting while you checked something?"
    ],
    [
     "お<ruby>待た<rt>また</rt></ruby>せいたしました",
     "Thank you for waiting"
    ],
    [
     "<ruby>少々<rt>しょうしょう</rt></ruby>お<ruby>待ち<rt>まち</rt></ruby>ください",
     "Please wait a moment"
    ],
    [
     "お<ruby>先に<rt>さきに</rt></ruby><ruby>失礼<rt>しつれい</rt></ruby>します",
     "Excuse me for leaving first"
    ],
    [
     "<ruby>待っ<rt>まっ</rt></ruby>ていただく<ruby>前<rt>まえ</rt></ruby>は「<ruby>少々<rt>しょうしょう</rt></ruby>お<ruby>待ち<rt>まち</rt></ruby>ください」、<ruby>後<rt>あと</rt></ruby>は「お<ruby>待た<rt>また</rt></ruby>せいたしました」です。",
     "Ask them to wait before the delay and thank them afterward."
    ]
   ],
   [
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>の<ruby>依頼<rt>いらい</rt></ruby>を<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>受け<rt>うけ</rt></ruby>ます。どれですか。",
     "Which phrase politely accepts a guest’s request?"
    ],
    [
     "はい、かしこまりました",
     "Certainly"
    ],
    [
     "うん、わかった",
     "Yeah, got it"
    ],
    [
     "おはようございます",
     "Good morning"
    ],
    [
     "<ruby>部屋<rt>へや</rt></ruby>に<ruby>入る<rt>はいる</rt></ruby><ruby>時<rt>とき</rt></ruby>は「<ruby>失礼<rt>しつれい</rt></ruby>いたします」、お<ruby>帰り<rt>かえり</rt></ruby>の<ruby>時<rt>とき</rt></ruby>は「ありがとうございました」と<ruby>言い<rt>いい</rt></ruby>ます。",
     "Excuse yourself when entering a room and thank guests when they leave."
    ]
   ],
   [
    [
     "<ruby>出勤<rt>しゅっきん</rt></ruby>して<ruby>同僚<rt>どうりょう</rt></ruby>に<ruby>会い<rt>あい</rt></ruby>ました。どれが<ruby>適切<rt>てきせつ</rt></ruby>ですか。",
     "You arrive at work and see a colleague. Which greeting fits?"
    ],
    [
     "おはようございます",
     "Good morning"
    ],
    [
     "お<ruby>休み<rt>やすみ</rt></ruby>なさい",
     "Good night"
    ],
    [
     "またね",
     "See you"
    ],
    [
     "<ruby>同僚<rt>どうりょう</rt></ruby>は<ruby>名字<rt>みょうじ</rt></ruby>に「さん」を<ruby>付け<rt>つけ</rt></ruby>て<ruby>呼び<rt>よび</rt></ruby>ます。<ruby>休憩<rt>きゅうけい</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>には「<ruby>休憩<rt>きゅうけい</rt></ruby>に<ruby>入り<rt>はいり</rt></ruby>ます」と<ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "Use family names with san and let colleagues know before taking a break."
    ]
   ],
   [
    [
     "<ruby>食事中<rt>しょくじちゅう</rt></ruby>の<ruby>お客様<rt>おきゃくさま</rt></ruby>のテーブルを<ruby>離れ<rt>はなれ</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You step away from a guest’s table during dinner. Which option fits?"
    ],
    [
     "<ruby>会釈<rt>えしゃく</rt></ruby>",
     "Light bow"
    ],
    [
     "<ruby>普通礼<rt>ふつうれい</rt></ruby>",
     "Standard bow"
    ],
    [
     "<ruby>最敬礼<rt>さいけいれい</rt></ruby>",
     "Deep bow"
    ],
    [
     "<ruby>約<rt>やく</rt></ruby>15<ruby>度<rt>ど</rt></ruby>の<ruby>軽い<rt>かるい</rt></ruby>おじぎです。",
     "Use a slight bow of about 15°."
    ]
   ],
   [
    [
     "<ruby>新しく<rt>あたらしく</rt></ruby><ruby>到着<rt>とうちゃく</rt></ruby>した<ruby>お客様<rt>おきゃくさま</rt></ruby>に「いらっしゃいませ」と<ruby>言い<rt>いい</rt></ruby>ました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You have just welcomed a new arrival. Which option fits?"
    ],
    [
     "<ruby>普通礼<rt>ふつうれい</rt></ruby>",
     "Standard bow"
    ],
    [
     "<ruby>最敬礼<rt>さいけいれい</rt></ruby>",
     "Deep bow"
    ],
    [
     "<ruby>会釈<rt>えしゃく</rt></ruby>",
     "Light bow"
    ],
    [
     "お<ruby>迎え<rt>むかえ</rt></ruby>は<ruby>約<rt>やく</rt></ruby>30<ruby>度<rt>ど</rt></ruby>が<ruby>基本<rt>きほん</rt></ruby>です。",
     "About 30° is usual for a welcome."
    ]
   ],
   [
    [
     "お<ruby>帰り<rt>かえり</rt></ruby>の<ruby>お客様<rt>おきゃくさま</rt></ruby>を<ruby>玄関<rt>げんかん</rt></ruby>で<ruby>丁寧<rt>ていねい</rt></ruby>にお<ruby>見送り<rt>みおくり</rt></ruby>します。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You give a formal farewell to departing guests at the entrance. Which option fits?"
    ],
    [
     "<ruby>最敬礼<rt>さいけいれい</rt></ruby>",
     "Deep bow"
    ],
    [
     "<ruby>会釈<rt>えしゃく</rt></ruby>",
     "Light bow"
    ],
    [
     "<ruby>普通礼<rt>ふつうれい</rt></ruby>",
     "Standard bow"
    ],
    [
     "<ruby>教科<rt>きょうか</rt></ruby><ruby>書<rt>しょ</rt></ruby>では<ruby>約<rt>やく</rt></ruby>45<ruby>度<rt>ど</rt></ruby>です。",
     "The textbook uses about 45° here."
    ]
   ],
   [
    [
     "<ruby>背筋<rt>せすじ</rt></ruby>は<ruby>伸び<rt>のび</rt></ruby>ていますが、<ruby>肩<rt>かた</rt></ruby>が<ruby>上がっ<rt>あがっ</rt></ruby>て<ruby>緊張<rt>きんちょう</rt></ruby>して<ruby>見え<rt>みえ</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Your back is straight but raised shoulders look tense. Which option fits?"
    ],
    [
     "<ruby>肩<rt>かた</rt></ruby>の<ruby>力<rt>ちから</rt></ruby>を<ruby>抜く<rt>ぬく</rt></ruby>",
     "Relax the shoulders"
    ],
    [
     "かかとを<ruby>付ける<rt>つける</rt></ruby>",
     "Bring heels together"
    ],
    [
     "<ruby>右手<rt>みぎて</rt></ruby>を<ruby>下<rt>した</rt></ruby>に<ruby>重ねる<rt>かさねる</rt></ruby>",
     "Place the right hand underneath"
    ],
    [
     "<ruby>肩<rt>かた</rt></ruby>を<ruby>自然<rt>しぜん</rt></ruby>な<ruby>位置<rt>いち</rt></ruby>に<ruby>戻し<rt>もどし</rt></ruby>ます。",
     "Let the shoulders settle naturally."
    ]
   ],
   [
    [
     "<ruby>足<rt>あし</rt></ruby>を<ruby>広げ<rt>ひろげ</rt></ruby>て<ruby>立っ<rt>たっ</rt></ruby>ています。<ruby>足元<rt>あしもと</rt></ruby>を<ruby>直し<rt>なおし</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You are standing with feet wide apart. Correct your stance. Which option fits?"
    ],
    [
     "かかとを<ruby>付ける<rt>つける</rt></ruby>",
     "Bring heels together"
    ],
    [
     "<ruby>右手<rt>みぎて</rt></ruby>を<ruby>下<rt>した</rt></ruby>に<ruby>重ねる<rt>かさねる</rt></ruby>",
     "Place the right hand underneath"
    ],
    [
     "<ruby>肩<rt>かた</rt></ruby>の<ruby>力<rt>ちから</rt></ruby>を<ruby>抜く<rt>ぬく</rt></ruby>",
     "Relax the shoulders"
    ],
    [
     "<ruby>つま先<rt>つまさき</rt></ruby>は<ruby>少し<rt>すこし</rt></ruby><ruby>開き<rt>ひらき</rt></ruby>ます。",
     "Keep toes slightly apart."
    ]
   ],
   [
    [
     "<ruby>腰<rt>こし</rt></ruby>より<ruby>少し<rt>すこし</rt></ruby><ruby>下<rt>した</rt></ruby>で<ruby>手<rt>て</rt></ruby>を<ruby>重ね<rt>かさね</rt></ruby>ます。<ruby>教科<rt>きょうか</rt></ruby><ruby>書<rt>しょ</rt></ruby>の<ruby>手<rt>て</rt></ruby>の<ruby>位置<rt>いち</rt></ruby>は？",
     "Fold your hands slightly below the waist. Which hand position does the text show?"
    ],
    [
     "<ruby>右手<rt>みぎて</rt></ruby>を<ruby>下<rt>した</rt></ruby>に<ruby>重ねる<rt>かさねる</rt></ruby>",
     "Place the right hand underneath"
    ],
    [
     "<ruby>肩<rt>かた</rt></ruby>の<ruby>力<rt>ちから</rt></ruby>を<ruby>抜く<rt>ぬく</rt></ruby>",
     "Relax the shoulders"
    ],
    [
     "かかとを<ruby>付ける<rt>つける</rt></ruby>",
     "Bring heels together"
    ],
    [
     "<ruby>右手<rt>みぎて</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>に<ruby>左手<rt>ひだりて</rt></ruby>を<ruby>軽く<rt>かるく</rt></ruby><ruby>置き<rt>おき</rt></ruby>ます。",
     "Rest the left hand lightly over the right."
    ]
   ],
   [
    [
     "「<ruby>お客様<rt>おきゃくさま</rt></ruby>を<ruby>迎え<rt>むかえ</rt></ruby>、<ruby>希望<rt>きぼう</rt></ruby>を<ruby>聞い<rt>きい</rt></ruby>て<ruby>対応<rt>たいおう</rt></ruby>する<ruby>仕事<rt>しごと</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Serving guests by welcoming them and meeting their needs”?"
    ],
    [
     "<ruby>接客<rt>せっきゃく</rt></ruby>",
     "Guest service"
    ],
    [
     "<ruby>会釈<rt>えしゃく</rt></ruby>",
     "Small bow"
    ],
    [
     "<ruby>最敬礼<rt>さいけいれい</rt></ruby>",
     "Deep bow"
    ],
    [
     "<ruby>接客<rt>せっきゃく</rt></ruby>は「<ruby>お客様<rt>おきゃくさま</rt></ruby>を<ruby>迎え<rt>むかえ</rt></ruby>、<ruby>希望<rt>きぼう</rt></ruby>を<ruby>聞い<rt>きい</rt></ruby>て<ruby>対応<rt>たいおう</rt></ruby>する<ruby>仕事<rt>しごと</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Guest service — Serving guests by welcoming them and meeting their needs."
    ]
   ],
   [
    [
     "「<ruby>すれ違う<rt>すれちがう</rt></ruby><ruby>時<rt>とき</rt></ruby>の<ruby>軽い<rt>かるい</rt></ruby>おじぎ」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A slight bow when passing a guest”?"
    ],
    [
     "<ruby>会釈<rt>えしゃく</rt></ruby>",
     "Small bow"
    ],
    [
     "<ruby>普通礼<rt>ふつうれい</rt></ruby>",
     "Standard bow"
    ],
    [
     "<ruby>敬意<rt>けいい</rt></ruby>",
     "Respect"
    ],
    [
     "<ruby>会釈<rt>えしゃく</rt></ruby>は「<ruby>すれ違う<rt>すれちがう</rt></ruby><ruby>時<rt>とき</rt></ruby>の<ruby>軽い<rt>かるい</rt></ruby>おじぎ」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Small bow — A slight bow when passing a guest."
    ]
   ],
   [
    [
     "「お<ruby>迎え<rt>むかえ</rt></ruby>によく<ruby>使う<rt>つかう</rt></ruby><ruby>約<rt>やく</rt></ruby>30<ruby>度<rt>ど</rt></ruby>のおじぎ」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The roughly 30-degree bow used to welcome people”?"
    ],
    [
     "<ruby>普通礼<rt>ふつうれい</rt></ruby>",
     "Standard bow"
    ],
    [
     "<ruby>最敬礼<rt>さいけいれい</rt></ruby>",
     "Deep bow"
    ],
    [
     "<ruby>背筋<rt>せすじ</rt></ruby>",
     "Back posture"
    ],
    [
     "<ruby>普通礼<rt>ふつうれい</rt></ruby>は「お<ruby>迎え<rt>むかえ</rt></ruby>によく<ruby>使う<rt>つかう</rt></ruby><ruby>約<rt>やく</rt></ruby>30<ruby>度<rt>ど</rt></ruby>のおじぎ」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Standard bow — The roughly 30-degree bow used to welcome people."
    ]
   ],
   [
    [
     "「<ruby>深い<rt>ふかい</rt></ruby>おわびの<ruby>時<rt>とき</rt></ruby>に<ruby>使う<rt>つかう</rt></ruby><ruby>約<rt>やく</rt></ruby>45<ruby>度<rt>ど</rt></ruby>のおじぎ」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The roughly 45-degree bow for a sincere apology”?"
    ],
    [
     "<ruby>最敬礼<rt>さいけいれい</rt></ruby>",
     "Deep bow"
    ],
    [
     "<ruby>敬意<rt>けいい</rt></ruby>",
     "Respect"
    ],
    [
     "<ruby>同僚<rt>どうりょう</rt></ruby>",
     "Colleague"
    ],
    [
     "<ruby>最敬礼<rt>さいけいれい</rt></ruby>は「<ruby>深い<rt>ふかい</rt></ruby>おわびの<ruby>時<rt>とき</rt></ruby>に<ruby>使う<rt>つかう</rt></ruby><ruby>約<rt>やく</rt></ruby>45<ruby>度<rt>ど</rt></ruby>のおじぎ」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Deep bow — The roughly 45-degree bow for a sincere apology."
    ]
   ],
   [
    [
     "「<ruby>相手<rt>あいて</rt></ruby>を<ruby>大切<rt>たいせつ</rt></ruby>に<ruby>思い<rt>おもい</rt></ruby>、うやまう<ruby>気持ち<rt>きもち</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The feeling of honoring another person”?"
    ],
    [
     "<ruby>敬意<rt>けいい</rt></ruby>",
     "Respect"
    ],
    [
     "<ruby>背筋<rt>せすじ</rt></ruby>",
     "Back posture"
    ],
    [
     "お<ruby>見送り<rt>みおくり</rt></ruby>",
     "Seeing guests off"
    ],
    [
     "<ruby>敬意<rt>けいい</rt></ruby>は「<ruby>相手<rt>あいて</rt></ruby>を<ruby>大切<rt>たいせつ</rt></ruby>に<ruby>思い<rt>おもい</rt></ruby>、うやまう<ruby>気持ち<rt>きもち</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Respect — The feeling of honoring another person."
    ]
   ],
   [
    [
     "「<ruby>立つ<rt>たつ</rt></ruby><ruby>時<rt>とき</rt></ruby>にまっすぐ<ruby>伸ばす<rt>のばす</rt></ruby><ruby>背中<rt>せなか</rt></ruby>の<ruby>線<rt>せん</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The line of the back kept straight when standing”?"
    ],
    [
     "<ruby>背筋<rt>せすじ</rt></ruby>",
     "Back posture"
    ],
    [
     "<ruby>同僚<rt>どうりょう</rt></ruby>",
     "Colleague"
    ],
    [
     "<ruby>接客<rt>せっきゃく</rt></ruby>",
     "Guest service"
    ],
    [
     "<ruby>背筋<rt>せすじ</rt></ruby>は「<ruby>立つ<rt>たつ</rt></ruby><ruby>時<rt>とき</rt></ruby>にまっすぐ<ruby>伸ばす<rt>のばす</rt></ruby><ruby>背中<rt>せなか</rt></ruby>の<ruby>線<rt>せん</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Back posture — The line of the back kept straight when standing."
    ]
   ],
   [
    [
     "「<ruby>同じ<rt>おなじ</rt></ruby><ruby>職場<rt>しょくば</rt></ruby>で<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>働く<rt>はたらく</rt></ruby><ruby>人<rt>ひと</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Someone who works alongside you”?"
    ],
    [
     "<ruby>同僚<rt>どうりょう</rt></ruby>",
     "Colleague"
    ],
    [
     "お<ruby>見送り<rt>みおくり</rt></ruby>",
     "Seeing guests off"
    ],
    [
     "<ruby>会釈<rt>えしゃく</rt></ruby>",
     "Small bow"
    ],
    [
     "<ruby>同僚<rt>どうりょう</rt></ruby>は「<ruby>同じ<rt>おなじ</rt></ruby><ruby>職場<rt>しょくば</rt></ruby>で<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>働く<rt>はたらく</rt></ruby><ruby>人<rt>ひと</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Colleague — Someone who works alongside you."
    ]
   ],
   [
    [
     "「<ruby>帰る<rt>かえる</rt></ruby><ruby>お客様<rt>おきゃくさま</rt></ruby>を<ruby>玄関<rt>げんかん</rt></ruby>などで<ruby>送る<rt>おくる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Saying goodbye to departing guests at the entrance”?"
    ],
    [
     "お<ruby>見送り<rt>みおくり</rt></ruby>",
     "Seeing guests off"
    ],
    [
     "<ruby>接客<rt>せっきゃく</rt></ruby>",
     "Guest service"
    ],
    [
     "<ruby>普通礼<rt>ふつうれい</rt></ruby>",
     "Standard bow"
    ],
    [
     "お<ruby>見送り<rt>みおくり</rt></ruby>は「<ruby>帰る<rt>かえる</rt></ruby><ruby>お客様<rt>おきゃくさま</rt></ruby>を<ruby>玄関<rt>げんかん</rt></ruby>などで<ruby>送る<rt>おくる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Seeing guests off — Saying goodbye to departing guests at the entrance."
    ]
   ]
  ],
  "base": 8,
  "terms": 14
 },
 {
  "title": [
   "<ruby>敬語<rt>けいご</rt></ruby>とご<ruby>案内<rt>あんない</rt></ruby>",
   "Polite speech & guiding"
  ],
  "p": "44–48",
  "v": [
   [
    "<ruby>敬語<rt>けいご</rt></ruby>",
    "Polite language"
   ],
   [
    "<ruby>尊敬<rt>そんけい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
    "Respectful speech"
   ],
   [
    "<ruby>謙譲<rt>けんじょう</rt></ruby><ruby>語<rt>ご</rt></ruby>",
    "Humble speech"
   ],
   [
    "<ruby>丁寧<rt>ていねい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
    "Polite forms"
   ],
   [
    "<ruby>案内<rt>あんない</rt></ruby>",
    "Guidance"
   ],
   [
    "<ruby>両手<rt>りょうて</rt></ruby>",
    "Both hands"
   ],
   [
    "<ruby>車いす<rt>くるまいす</rt></ruby>",
    "Wheelchair"
   ],
   [
    "<ruby>正面<rt>しょうめん</rt></ruby>",
    "Front"
   ],
   [
    "<ruby>希望<rt>きぼう</rt></ruby>",
    "Preference"
   ],
   [
    "<ruby>筆談<rt>ひつだん</rt></ruby>",
    "Written communication"
   ],
   [
    "<ruby>手話<rt>しゅわ</rt></ruby>",
    "Sign language"
   ]
  ],
  "q": [
   [
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>は<ruby>杖<rt>つえ</rt></ruby>を<ruby>使い<rt>つかい</rt></ruby>、ゆっくり<ruby>歩い<rt>あるい</rt></ruby>ています。レストランまでどう<ruby>案内<rt>あんない</rt></ruby>しますか。",
     "A guest walks slowly with a cane. How do you lead them to the restaurant?"
    ],
    [
     "<ruby>左前<rt>さぜん</rt></ruby>を<ruby>二<rt>に</rt></ruby>、<ruby>三歩<rt>さんぽ</rt></ruby><ruby>先に<rt>さきに</rt></ruby><ruby>歩き<rt>あるき</rt></ruby>、<ruby>速<rt>はや</rt></ruby>さを<ruby>合わせる<rt>あわせる</rt></ruby>",
     "Walk two or three steps ahead on the left at their pace"
    ],
    [
     "<ruby>先に<rt>さきに</rt></ruby><ruby>着い<rt>つい</rt></ruby>て<ruby>待つ<rt>まつ</rt></ruby>",
     "Go ahead and wait there"
    ],
    [
     "<ruby>後ろ<rt>うしろ</rt></ruby>から<ruby>急が<rt>いそが</rt></ruby>せる",
     "Hurry them from behind"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>に<ruby>合わせ<rt>あわせ</rt></ruby>、<ruby>希望<rt>きぼう</rt></ruby>があれば<ruby>出入り口<rt>でいりぐち</rt></ruby>に<ruby>近い<rt>ちかい</rt></ruby><ruby>席<rt>せき</rt></ruby>を<ruby>案内<rt>あんない</rt></ruby>します。",
     "Match their pace and offer a seat near the entrance if requested."
    ]
   ],
   [
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>が「<ruby>来る<rt>くる</rt></ruby>」を<ruby>尊敬<rt>そんけい</rt></ruby><ruby>語<rt>ご</rt></ruby>でどう<ruby>言い<rt>いい</rt></ruby>ますか。",
     "Which respectful form describes a guest coming?"
    ],
    [
     "いらっしゃる",
     "Come, respectful"
    ],
    [
     "<ruby>参る<rt>まいる</rt></ruby>",
     "Come, humble"
    ],
    [
     "<ruby>来ま<rt>きま</rt></ruby>す",
     "Come, polite"
    ],
    [
     "<ruby>尊敬<rt>そんけい</rt></ruby><ruby>語<rt>ご</rt></ruby>は<ruby>相手<rt>あいて</rt></ruby>の<ruby>動作<rt>どうさ</rt></ruby>に<ruby>使い<rt>つかい</rt></ruby>ます。<ruby>自分<rt>じぶん</rt></ruby>の<ruby>動作<rt>どうさ</rt></ruby>には<ruby>謙譲<rt>けんじょう</rt></ruby><ruby>語<rt>ご</rt></ruby>、<ruby>文<rt>ぶん</rt></ruby>の<ruby>最後<rt>さいご</rt></ruby>には<ruby>丁寧<rt>ていねい</rt></ruby><ruby>語<rt>ご</rt></ruby>の「です」「ます」を<ruby>使え<rt>つかえ</rt></ruby>ます。",
     "Use respectful forms for others, humble forms for yourself and polite endings such as desu and masu."
    ]
   ],
   [
    [
     "ルームキーをどう<ruby>渡し<rt>わたし</rt></ruby>ますか。",
     "How do you hand over a room key?"
    ],
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>から<ruby>読める<rt>よめる</rt></ruby><ruby>向き<rt>むき</rt></ruby>で<ruby>両手<rt>りょうて</rt></ruby>で<ruby>渡す<rt>わたす</rt></ruby>",
     "Use both hands with text facing the guest"
    ],
    [
     "<ruby>片手<rt>かたて</rt></ruby>で<ruby>投げる<rt>なげる</rt></ruby>",
     "Toss it with one hand"
    ],
    [
     "<ruby>自分<rt>じぶん</rt></ruby>に<ruby>向け<rt>むけ</rt></ruby>て<ruby>置く<rt>おく</rt></ruby>",
     "Set it facing yourself"
    ],
    [
     "<ruby>荷物<rt>にもつ</rt></ruby>も<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>扱い<rt>あつかい</rt></ruby>ます。<ruby>地図<rt>ちず</rt></ruby>は<ruby>手のひら<rt>てのひら</rt></ruby>を<ruby>上<rt>うえ</rt></ruby>にして<ruby>指<rt>ゆび</rt></ruby>を<ruby>四本<rt>よんほん</rt></ruby>そろえて<ruby>示し<rt>しめし</rt></ruby>ます。",
     "Handle bags carefully too. Indicate directions on maps with palm up and four fingers together."
    ]
   ],
   [
    [
     "<ruby>車いす<rt>くるまいす</rt></ruby>の<ruby>お客様<rt>おきゃくさま</rt></ruby>と<ruby>話す<rt>はなす</rt></ruby><ruby>時<rt>とき</rt></ruby>、<ruby>何に<rt>なにに</rt></ruby><ruby>気<rt>き</rt></ruby>をつけますか。",
     "How should you talk with a wheelchair user?"
    ],
    [
     "<ruby>目<rt>め</rt></ruby>の<ruby>高<rt>たか</rt></ruby>さを<ruby>合わせる<rt>あわせる</rt></ruby>",
     "Meet their eye level"
    ],
    [
     "<ruby>同行<rt>どうこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>だけに<ruby>話す<rt>はなす</rt></ruby>",
     "Speak only to their companion"
    ],
    [
     "<ruby>黙っ<rt>だまっ</rt></ruby>て<ruby>車いす<rt>くるまいす</rt></ruby>を<ruby>動かす<rt>うごかす</rt></ruby>",
     "Move the chair silently"
    ],
    [
     "<ruby>本人<rt>ほんにん</rt></ruby>の<ruby>希望<rt>きぼう</rt></ruby>を<ruby>聞き<rt>きき</rt></ruby>ます。<ruby>駐車<rt>ちゅうしゃ</rt></ruby><ruby>場<rt>じょう</rt></ruby>は<ruby>施設<rt>しせつ</rt></ruby>に<ruby>近く<rt>ちかく</rt></ruby><ruby>広い<rt>ひろい</rt></ruby><ruby>場所<rt>ばしょ</rt></ruby>を<ruby>案内<rt>あんない</rt></ruby>します。",
     "Ask what they prefer. Offer a spacious parking spot near the building."
    ]
   ],
   [
    [
     "<ruby>目<rt>め</rt></ruby>が<ruby>不<rt>ふ</rt></ruby><ruby>自由<rt>じゆう</rt></ruby>な<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>困っ<rt>こまっ</rt></ruby>ているようです。どうしますか。",
     "A visually impaired guest seems to need help. What do you do?"
    ],
    [
     "<ruby>正面<rt>しょうめん</rt></ruby>から<ruby>声<rt>こえ</rt></ruby>をかけて<ruby>希望<rt>きぼう</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Speak from the front and ask what help they want"
    ],
    [
     "<ruby>急<rt>きゅう</rt></ruby>に<ruby>腕<rt>うで</rt></ruby>を<ruby>引く<rt>ひく</rt></ruby>",
     "Suddenly pull their arm"
    ],
    [
     "<ruby>後ろ<rt>うしろ</rt></ruby>から<ruby>押す<rt>おす</rt></ruby>",
     "Push from behind"
    ],
    [
     "おもてなしは<ruby>必要<rt>ひつよう</rt></ruby>なことを<ruby>考え<rt>かんがえ</rt></ruby>て<ruby>行動<rt>こうどう</rt></ruby>することです。エレベーターでも<ruby>お客様<rt>おきゃくさま</rt></ruby>を<ruby>優先<rt>ゆうせん</rt></ruby>します。",
     "Hospitality means anticipating needs. Give guests priority in the elevator too."
    ]
   ],
   [
    [
     "<ruby>耳<rt>みみ</rt></ruby>が<ruby>聞こえ<rt>きこえ</rt></ruby>にくい<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>受付<rt>うけつけ</rt></ruby>に<ruby>来ま<rt>きま</rt></ruby>した。どうしますか。",
     "A guest with hearing loss arrives. What do you do?"
    ],
    [
     "<ruby>筆談<rt>ひつだん</rt></ruby>や<ruby>手話<rt>しゅわ</rt></ruby>など<ruby>希望<rt>きぼう</rt></ruby>の<ruby>方法<rt>ほうほう</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby>",
     "Use writing or signing as preferred"
    ],
    [
     "<ruby>後ろ<rt>うしろ</rt></ruby>から<ruby>大声<rt>おおごえ</rt></ruby>で<ruby>話す<rt>はなす</rt></ruby>",
     "Shout from behind"
    ],
    [
     "<ruby>説明<rt>せつめい</rt></ruby>を<ruby>省く<rt>はぶく</rt></ruby>",
     "Omit the explanation"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>が<ruby>分かり<rt>わかり</rt></ruby>やすい<ruby>方法<rt>ほうほう</rt></ruby>を<ruby>選び<rt>えらび</rt></ruby>ます。<ruby>文化<rt>ぶんか</rt></ruby>や<ruby>宗教<rt>しゅうきょう</rt></ruby>の<ruby>違い<rt>ちがい</rt></ruby>にも<ruby>配慮<rt>はいりょ</rt></ruby>します。",
     "Adapt communication and respect cultural and religious differences."
    ]
   ],
   [
    [
     "「<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>部屋<rt>へや</rt></ruby>に<ruby>忘れ<rt>わすれ</rt></ruby>ました」と<ruby>言わ<rt>いわ</rt></ruby>れました。どうしますか。",
     "A guest left the room key inside. What should you do?"
    ],
    [
     "<ruby>本人<rt>ほんにん</rt></ruby>と<ruby>部屋<rt>へや</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>して<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>行く<rt>いく</rt></ruby>",
     "Verify identity and room number and accompany them"
    ],
    [
     "<ruby>合鍵<rt>あいかぎ</rt></ruby>を<ruby>誰<rt>だれ</rt></ruby>にでも<ruby>貸す<rt>かす</rt></ruby>",
     "Lend spare keys to anyone"
    ],
    [
     "<ruby>名前<rt>なまえ</rt></ruby>を<ruby>聞か<rt>きか</rt></ruby>ずに<ruby>開ける<rt>あける</rt></ruby>",
     "Open without checking the name"
    ],
    [
     "<ruby>施設<rt>しせつ</rt></ruby>の<ruby>手順<rt>てじゅん</rt></ruby>で<ruby>本人<rt>ほんにん</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>をしてから、<ruby>部屋<rt>へや</rt></ruby>まで<ruby>同行<rt>どうこう</rt></ruby>して<ruby>開け<rt>あけ</rt></ruby>ます。",
     "Follow identity checks before escorting the guest and unlocking the room."
    ]
   ],
   [
    [
     "「<ruby>社長<rt>しゃちょう</rt></ruby>がおっしゃる」の「おっしゃる」は？",
     "Classify ossharu in a sentence about what the director says. Which option fits?"
    ],
    [
     "<ruby>尊敬<rt>そんけい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Respectful form"
    ],
    [
     "<ruby>謙譲<rt>けんじょう</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Humble form"
    ],
    [
     "<ruby>丁寧<rt>ていねい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Polite form"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>の「<ruby>言う<rt>ゆう</rt></ruby>」を<ruby>高め<rt>たかめ</rt></ruby>ます。",
     "It elevates the other person’s act of speaking."
    ]
   ],
   [
    [
     "「<ruby>私<rt>わたくし</rt></ruby>が<ruby>申し<rt>もうし</rt></ruby>ます」の「<ruby>申す<rt>もうす</rt></ruby>」は？",
     "Classify mōsu when speaking about yourself. Which option fits?"
    ],
    [
     "<ruby>謙譲<rt>けんじょう</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Humble form"
    ],
    [
     "<ruby>丁寧<rt>ていねい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Polite form"
    ],
    [
     "<ruby>尊敬<rt>そんけい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Respectful form"
    ],
    [
     "<ruby>自分<rt>じぶん</rt></ruby>の「<ruby>言う<rt>ゆう</rt></ruby>」を<ruby>低く<rt>ひくく</rt></ruby>します。",
     "It humbles your own act of speaking."
    ]
   ],
   [
    [
     "「こちらが<ruby>入口<rt>いりぐち</rt></ruby>です」の「です」は？",
     "Classify desu in a polite statement identifying the entrance. Which option fits?"
    ],
    [
     "<ruby>丁寧<rt>ていねい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Polite form"
    ],
    [
     "<ruby>尊敬<rt>そんけい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Respectful form"
    ],
    [
     "<ruby>謙譲<rt>けんじょう</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Humble form"
    ],
    [
     "<ruby>文<rt>ぶん</rt></ruby>の<ruby>終わり<rt>おわり</rt></ruby>を<ruby>丁寧<rt>ていねい</rt></ruby>にします。",
     "It makes the sentence ending polite."
    ]
   ],
   [
    [
     "<ruby>急<rt>きゅう</rt></ruby>な<ruby>特別<rt>とくべつ</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>の<ruby>希望<rt>きぼう</rt></ruby>があり、<ruby>自分<rt>じぶん</rt></ruby>では<ruby>決め<rt>きめ</rt></ruby>られません。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A guest asks for a special rate beyond your authority. Which option fits?"
    ],
    [
     "<ruby>上司<rt>じょうし</rt></ruby>に<ruby>相談<rt>そうだん</rt></ruby>する",
     "Consult a supervisor"
    ],
    [
     "<ruby>声<rt>こえ</rt></ruby>をかける",
     "Offer assistance"
    ],
    [
     "<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>運ぶ<rt>はこぶ</rt></ruby>",
     "Carry the bags with care"
    ],
    [
     "すぐに<ruby>断ら<rt>ことわら</rt></ruby>ず、できることを<ruby>確かめ<rt>たしかめ</rt></ruby>ます。",
     "Check what is possible before declining."
    ]
   ],
   [
    [
     "ロビーで<ruby>周り<rt>まわり</rt></ruby>を<ruby>見<rt>み</rt></ruby>ながら<ruby>何か<rt>なにか</rt></ruby>を<ruby>探し<rt>さがし</rt></ruby>ている<ruby>方<rt>ほう</rt></ruby>がいます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Someone in the lobby seems to be looking for something. Which option fits?"
    ],
    [
     "<ruby>声<rt>こえ</rt></ruby>をかける",
     "Offer assistance"
    ],
    [
     "<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>運ぶ<rt>はこぶ</rt></ruby>",
     "Carry the bags with care"
    ],
    [
     "<ruby>上司<rt>じょうし</rt></ruby>に<ruby>相談<rt>そうだん</rt></ruby>する",
     "Consult a supervisor"
    ],
    [
     "「<ruby>何か<rt>なにか</rt></ruby>お<ruby>探し<rt>さがし</rt></ruby>ですか」と<ruby>聞き<rt>きき</rt></ruby>ます。",
     "Ask if they are looking for something."
    ]
   ],
   [
    [
     "「このかばんを<ruby>部屋<rt>へや</rt></ruby>までお<ruby>願い<rt>ねがい</rt></ruby>します」と<ruby>預かり<rt>あずかり</rt></ruby>ました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A guest entrusts a bag to you for delivery to their room. Which option fits?"
    ],
    [
     "<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>運ぶ<rt>はこぶ</rt></ruby>",
     "Carry the bags with care"
    ],
    [
     "<ruby>上司<rt>じょうし</rt></ruby>に<ruby>相談<rt>そうだん</rt></ruby>する",
     "Consult a supervisor"
    ],
    [
     "<ruby>声<rt>こえ</rt></ruby>をかける",
     "Offer assistance"
    ],
    [
     "<ruby>壊れ物<rt>こわれもの</rt></ruby>にも<ruby>注意<rt>ちゅうい</rt></ruby>して<ruby>届け<rt>とどけ</rt></ruby>ます。",
     "Protect fragile contents during delivery."
    ]
   ],
   [
    [
     "「<ruby>料理<rt>りょうり</rt></ruby>」の<ruby>前<rt>まえ</rt></ruby>に「お」を<ruby>付ける<rt>つける</rt></ruby>と？",
     "Which expression adds the polite prefix o to ryōri?"
    ],
    [
     "お<ruby>料理<rt>りょうり</rt></ruby>",
     "A meal, politely"
    ],
    [
     "ご<ruby>宿泊<rt>しゅくはく</rt></ruby>",
     "A stay, politely"
    ],
    [
     "ございます",
     "Polite form of to be"
    ],
    [
     "<ruby>名詞<rt>めいし</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に「お」を<ruby>付ける<rt>つける</rt></ruby><ruby>例<rt>れい</rt></ruby>です。",
     "The prefix goes before the noun."
    ]
   ],
   [
    [
     "<ruby>泊まる<rt>とまる</rt></ruby>ことを<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>表す<rt>あらわす</rt></ruby>ため「ご」を<ruby>使い<rt>つかい</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Choose the expression for staying overnight with the prefix go. Which option fits?"
    ],
    [
     "ご<ruby>宿泊<rt>しゅくはく</rt></ruby>",
     "A stay, politely"
    ],
    [
     "ございます",
     "Polite form of to be"
    ],
    [
     "お<ruby>料理<rt>りょうり</rt></ruby>",
     "A meal, politely"
    ],
    [
     "「ご<ruby>宿泊<rt>しゅくはく</rt></ruby>ありがとうございます」と<ruby>言え<rt>いえ</rt></ruby>ます。",
     "You can use this when thanking guests for their stay."
    ]
   ],
   [
    [
     "「<ruby>朝食<rt>ちょうしょく</rt></ruby><ruby>会場<rt>かいじょう</rt></ruby>は<ruby>二<rt>に</rt></ruby><ruby>階<rt>かい</rt></ruby>にあります」の「あります」をさらに<ruby>丁寧<rt>ていねい</rt></ruby>にすると？",
     "Choose a more formal replacement for arimasu when giving the breakfast location. Which option fits?"
    ],
    [
     "ございます",
     "Polite form of to be"
    ],
    [
     "お<ruby>料理<rt>りょうり</rt></ruby>",
     "A meal, politely"
    ],
    [
     "ご<ruby>宿泊<rt>しゅくはく</rt></ruby>",
     "A stay, politely"
    ],
    [
     "「<ruby>二<rt>に</rt></ruby><ruby>階<rt>かい</rt></ruby>にございます」と<ruby>案内<rt>あんない</rt></ruby>します。",
     "Use this formal ending when giving directions."
    ]
   ],
   [
    [
     "「<ruby>相手<rt>あいて</rt></ruby>への<ruby>敬意<rt>けいい</rt></ruby>を<ruby>示す<rt>しめす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>の<ruby>総称<rt>そうしょう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The general term for language showing respect”?"
    ],
    [
     "<ruby>敬語<rt>けいご</rt></ruby>",
     "Polite language"
    ],
    [
     "<ruby>尊敬<rt>そんけい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Respectful speech"
    ],
    [
     "<ruby>丁寧<rt>ていねい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Polite forms"
    ],
    [
     "<ruby>敬語<rt>けいご</rt></ruby>は「<ruby>相手<rt>あいて</rt></ruby>への<ruby>敬意<rt>けいい</rt></ruby>を<ruby>示す<rt>しめす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>の<ruby>総称<rt>そうしょう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Polite language — The general term for language showing respect."
    ]
   ],
   [
    [
     "「<ruby>お客様<rt>おきゃくさま</rt></ruby>の<ruby>動作<rt>どうさ</rt></ruby>を<ruby>高め<rt>たかめ</rt></ruby>て<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Language that elevates a guest’s actions”?"
    ],
    [
     "<ruby>尊敬<rt>そんけい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Respectful speech"
    ],
    [
     "<ruby>謙譲<rt>けんじょう</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Humble speech"
    ],
    [
     "<ruby>案内<rt>あんない</rt></ruby>",
     "Guidance"
    ],
    [
     "<ruby>尊敬<rt>そんけい</rt></ruby><ruby>語<rt>ご</rt></ruby>は「<ruby>お客様<rt>おきゃくさま</rt></ruby>の<ruby>動作<rt>どうさ</rt></ruby>を<ruby>高め<rt>たかめ</rt></ruby>て<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Respectful speech — Language that elevates a guest’s actions."
    ]
   ],
   [
    [
     "「<ruby>自分<rt>じぶん</rt></ruby>の<ruby>動作<rt>どうさ</rt></ruby>を<ruby>低く<rt>ひくく</rt></ruby>して<ruby>相手<rt>あいて</rt></ruby>を<ruby>立てる<rt>たてる</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Language humbling your own actions to honor someone”?"
    ],
    [
     "<ruby>謙譲<rt>けんじょう</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Humble speech"
    ],
    [
     "<ruby>丁寧<rt>ていねい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Polite forms"
    ],
    [
     "<ruby>両手<rt>りょうて</rt></ruby>",
     "Both hands"
    ],
    [
     "<ruby>謙譲<rt>けんじょう</rt></ruby><ruby>語<rt>ご</rt></ruby>は「<ruby>自分<rt>じぶん</rt></ruby>の<ruby>動作<rt>どうさ</rt></ruby>を<ruby>低く<rt>ひくく</rt></ruby>して<ruby>相手<rt>あいて</rt></ruby>を<ruby>立てる<rt>たてる</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Humble speech — Language humbling your own actions to honor someone."
    ]
   ],
   [
    [
     "「「です」「ます」を<ruby>使う<rt>つかう</rt></ruby><ruby>話し<rt>はなし</rt></ruby><ruby>方<rt>かた</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Speech using desu and masu endings”?"
    ],
    [
     "<ruby>丁寧<rt>ていねい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Polite forms"
    ],
    [
     "<ruby>案内<rt>あんない</rt></ruby>",
     "Guidance"
    ],
    [
     "<ruby>車いす<rt>くるまいす</rt></ruby>",
     "Wheelchair"
    ],
    [
     "<ruby>丁寧<rt>ていねい</rt></ruby><ruby>語<rt>ご</rt></ruby>は「「です」「ます」を<ruby>使う<rt>つかう</rt></ruby><ruby>話し<rt>はなし</rt></ruby><ruby>方<rt>かた</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Polite forms — Speech using desu and masu endings."
    ]
   ],
   [
    [
     "「<ruby>目的<rt>もくてき</rt></ruby>の<ruby>場所<rt>ばしょ</rt></ruby>まで<ruby>道<rt>みち</rt></ruby>を<ruby>教え<rt>おしえ</rt></ruby>たり、<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>行っ<rt>いっ</rt></ruby>たりすること」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Giving directions or escorting someone to a destination”?"
    ],
    [
     "<ruby>案内<rt>あんない</rt></ruby>",
     "Guidance"
    ],
    [
     "<ruby>両手<rt>りょうて</rt></ruby>",
     "Both hands"
    ],
    [
     "<ruby>正面<rt>しょうめん</rt></ruby>",
     "Front"
    ],
    [
     "<ruby>案内<rt>あんない</rt></ruby>は「<ruby>目的<rt>もくてき</rt></ruby>の<ruby>場所<rt>ばしょ</rt></ruby>まで<ruby>道<rt>みち</rt></ruby>を<ruby>教え<rt>おしえ</rt></ruby>たり、<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>行っ<rt>いっ</rt></ruby>たりすること」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Guidance — Giving directions or escorting someone to a destination."
    ]
   ],
   [
    [
     "「<ruby>右手<rt>みぎて</rt></ruby>と<ruby>左手<rt>ひだりて</rt></ruby>を<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>使う<rt>つかう</rt></ruby><ruby>時<rt>とき</rt></ruby>の<ruby>言い<rt>いい</rt></ruby><ruby>方<rt>かた</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The right and left hands together”?"
    ],
    [
     "<ruby>両手<rt>りょうて</rt></ruby>",
     "Both hands"
    ],
    [
     "<ruby>車いす<rt>くるまいす</rt></ruby>",
     "Wheelchair"
    ],
    [
     "<ruby>希望<rt>きぼう</rt></ruby>",
     "Preference"
    ],
    [
     "<ruby>両手<rt>りょうて</rt></ruby>は「<ruby>右手<rt>みぎて</rt></ruby>と<ruby>左手<rt>ひだりて</rt></ruby>を<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>使う<rt>つかう</rt></ruby><ruby>時<rt>とき</rt></ruby>の<ruby>言い<rt>いい</rt></ruby><ruby>方<rt>かた</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Both hands — The right and left hands together."
    ]
   ],
   [
    [
     "「<ruby>座っ<rt>すわっ</rt></ruby>たまま<ruby>車輪<rt>しゃりん</rt></ruby>で<ruby>移動<rt>いどう</rt></ruby>できるいす」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A wheeled seat used for mobility”?"
    ],
    [
     "<ruby>車いす<rt>くるまいす</rt></ruby>",
     "Wheelchair"
    ],
    [
     "<ruby>正面<rt>しょうめん</rt></ruby>",
     "Front"
    ],
    [
     "<ruby>筆談<rt>ひつだん</rt></ruby>",
     "Written communication"
    ],
    [
     "<ruby>車いす<rt>くるまいす</rt></ruby>は「<ruby>座っ<rt>すわっ</rt></ruby>たまま<ruby>車輪<rt>しゃりん</rt></ruby>で<ruby>移動<rt>いどう</rt></ruby>できるいす」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Wheelchair — A wheeled seat used for mobility."
    ]
   ],
   [
    [
     "「<ruby>相手<rt>あいて</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>が<ruby>向い<rt>むい</rt></ruby>ているまっすぐ<ruby>前<rt>まえ</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The direction directly in front of a person”?"
    ],
    [
     "<ruby>正面<rt>しょうめん</rt></ruby>",
     "Front"
    ],
    [
     "<ruby>希望<rt>きぼう</rt></ruby>",
     "Preference"
    ],
    [
     "<ruby>手話<rt>しゅわ</rt></ruby>",
     "Sign language"
    ],
    [
     "<ruby>正面<rt>しょうめん</rt></ruby>は「<ruby>相手<rt>あいて</rt></ruby>の<ruby>顔<rt>かお</rt></ruby>が<ruby>向い<rt>むい</rt></ruby>ているまっすぐ<ruby>前<rt>まえ</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Front — The direction directly in front of a person."
    ]
   ],
   [
    [
     "「「<ruby>窓側<rt>まどがわ</rt></ruby>に<ruby>座り<rt>すわり</rt></ruby>たい」など<ruby>本人<rt>ほんにん</rt></ruby>が<ruby>望む<rt>のぞむ</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “What someone wants, such as a window seat”?"
    ],
    [
     "<ruby>希望<rt>きぼう</rt></ruby>",
     "Preference"
    ],
    [
     "<ruby>筆談<rt>ひつだん</rt></ruby>",
     "Written communication"
    ],
    [
     "<ruby>敬語<rt>けいご</rt></ruby>",
     "Polite language"
    ],
    [
     "<ruby>希望<rt>きぼう</rt></ruby>は「「<ruby>窓側<rt>まどがわ</rt></ruby>に<ruby>座り<rt>すわり</rt></ruby>たい」など<ruby>本人<rt>ほんにん</rt></ruby>が<ruby>望む<rt>のぞむ</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Preference — What someone wants, such as a window seat."
    ]
   ],
   [
    [
     "「<ruby>紙<rt>かみ</rt></ruby>に<ruby>文字<rt>もじ</rt></ruby>を<ruby>書い<rt>かい</rt></ruby>て<ruby>やり取り<rt>やりとり</rt></ruby>すること」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Exchanging messages by writing on paper”?"
    ],
    [
     "<ruby>筆談<rt>ひつだん</rt></ruby>",
     "Written communication"
    ],
    [
     "<ruby>手話<rt>しゅわ</rt></ruby>",
     "Sign language"
    ],
    [
     "<ruby>尊敬<rt>そんけい</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Respectful speech"
    ],
    [
     "<ruby>筆談<rt>ひつだん</rt></ruby>は「<ruby>紙<rt>かみ</rt></ruby>に<ruby>文字<rt>もじ</rt></ruby>を<ruby>書い<rt>かい</rt></ruby>て<ruby>やり取り<rt>やりとり</rt></ruby>すること」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Written communication — Exchanging messages by writing on paper."
    ]
   ],
   [
    [
     "「<ruby>手<rt>て</rt></ruby>の<ruby>形<rt>かたち</rt></ruby>や<ruby>動き<rt>うごき</rt></ruby>、<ruby>顔<rt>かお</rt></ruby>の<ruby>表情<rt>ひょうじょう</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby><ruby>言語<rt>げんご</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A language using hand shapes, movement and facial expressions”?"
    ],
    [
     "<ruby>手話<rt>しゅわ</rt></ruby>",
     "Sign language"
    ],
    [
     "<ruby>敬語<rt>けいご</rt></ruby>",
     "Polite language"
    ],
    [
     "<ruby>謙譲<rt>けんじょう</rt></ruby><ruby>語<rt>ご</rt></ruby>",
     "Humble speech"
    ],
    [
     "<ruby>手話<rt>しゅわ</rt></ruby>は「<ruby>手<rt>て</rt></ruby>の<ruby>形<rt>かたち</rt></ruby>や<ruby>動き<rt>うごき</rt></ruby>、<ruby>顔<rt>かお</rt></ruby>の<ruby>表情<rt>ひょうじょう</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby><ruby>言語<rt>げんご</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Sign language — A language using hand shapes, movement and facial expressions."
    ]
   ]
  ],
  "base": 7,
  "terms": 16
 },
 {
  "title": [
   "<ruby>電話<rt>でんわ</rt></ruby>とクレーム",
   "Calls & complaints"
  ],
  "p": "49–50",
  "v": [
   [
    "<ruby>電話<rt>でんわ</rt></ruby><ruby>応対<rt>おうたい</rt></ruby>",
    "Phone etiquette"
   ],
   [
    "<ruby>取り次ぎ<rt>とりつぎ</rt></ruby>",
    "Call transfer"
   ],
   [
    "<ruby>受話器<rt>じゅわき</rt></ruby>",
    "Handset"
   ],
   [
    "<ruby>苦情<rt>くじょう</rt></ruby>",
    "Complaint"
   ],
   [
    "<ruby>上司<rt>じょうし</rt></ruby>",
    "Supervisor"
   ],
   [
    "<ruby>報告<rt>ほうこく</rt></ruby>",
    "Report"
   ],
   [
    "<ruby>記録<rt>きろく</rt></ruby>",
    "Record"
   ],
   [
    "<ruby>謝罪<rt>しゃざい</rt></ruby>",
    "Apology"
   ]
  ],
  "q": [
   [
    [
     "「<ruby>隣<rt>となり</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>がうるさくて<ruby>眠れ<rt>ねむれ</rt></ruby>ません」と<ruby>電話<rt>でんわ</rt></ruby>がありました。<ruby>最初<rt>さいしょ</rt></ruby>の<ruby>対応<rt>たいおう</rt></ruby>はどれですか。",
     "A caller cannot sleep because of noise next door. What is your first response?"
    ],
    [
     "<ruby>迷惑<rt>めいわく</rt></ruby>をかけたことをわび、<ruby>話<rt>はなし</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Apologize for the disturbance and listen"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>の<ruby>話<rt>はなし</rt></ruby>を<ruby>途中<rt>とちゅう</rt></ruby>で<ruby>止める<rt>とめる</rt></ruby>",
     "Interrupt the guest"
    ],
    [
     "すぐに<ruby>全額<rt>ぜんがく</rt></ruby><ruby>返す<rt>かえす</rt></ruby>と<ruby>約束<rt>やくそく</rt></ruby>する",
     "Promise a full refund immediately"
    ],
    [
     "<ruby>最後<rt>さいご</rt></ruby>まで<ruby>聞き<rt>きき</rt></ruby>、<ruby>事実<rt>じじつ</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>して<ruby>上司<rt>じょうし</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>します。<ruby>自分<rt>じぶん</rt></ruby>だけで<ruby>決め<rt>きめ</rt></ruby>ません。",
     "Listen fully, check the facts and report to a supervisor before making decisions."
    ]
   ],
   [
    [
     "<ruby>電話<rt>でんわ</rt></ruby>を<ruby>取る<rt>とる</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>何を<rt>なにを</rt></ruby><ruby>準備<rt>じゅんび</rt></ruby>しますか。",
     "What should be ready before you answer the phone?"
    ],
    [
     "メモと<ruby>筆記<rt>ひっき</rt></ruby><ruby>用<rt>よう</rt></ruby><ruby>具<rt>ぐ</rt></ruby>",
     "Notepad and pen"
    ],
    [
     "お<ruby>釣り<rt>つり</rt></ruby>",
     "Change"
    ],
    [
     "<ruby>食器<rt>しょっき</rt></ruby>",
     "Tableware"
    ],
    [
     "<ruby>名前<rt>なまえ</rt></ruby>、<ruby>用件<rt>ようけん</rt></ruby>、<ruby>折り返し<rt>おりかえし</rt></ruby>の<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>を<ruby>正確<rt>せいかく</rt></ruby>に<ruby>記録<rt>きろく</rt></ruby>します。",
     "Record the name, message and callback details accurately."
    ]
   ],
   [
    [
     "<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>電話<rt>でんわ</rt></ruby>を<ruby>取り次ぐ<rt>とりつぐ</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>何を<rt>なにを</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>しますか。",
     "What should you check before transferring a call?"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>や<ruby>会社<rt>かいしゃ</rt></ruby><ruby>名<rt>めい</rt></ruby>",
     "Caller’s name or company"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>の<ruby>年齢<rt>ねんれい</rt></ruby>",
     "Caller’s age"
    ],
    [
     "<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>の<ruby>自宅<rt>じたく</rt></ruby>の<ruby>住所<rt>じゅうしょ</rt></ruby>",
     "Employee’s home address"
    ],
    [
     "<ruby>電話<rt>でんわ</rt></ruby>を<ruby>受け<rt>うけ</rt></ruby>たらまず<ruby>名乗り<rt>なのり</rt></ruby>、<ruby>相手<rt>あいて</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>してから<ruby>取り次ぎ<rt>とりつぎ</rt></ruby>ます。",
     "Identify yourself first, then confirm the caller before transferring."
    ]
   ],
   [
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>との<ruby>電話<rt>でんわ</rt></ruby>が<ruby>終わり<rt>おわり</rt></ruby>ました。いつ<ruby>受話器<rt>じゅわき</rt></ruby>を<ruby>置き<rt>おき</rt></ruby>ますか。",
     "The conversation is over. When should you hang up?"
    ],
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>切っ<rt>きっ</rt></ruby>た<ruby>後<rt>あと</rt></ruby>",
     "After the guest hangs up"
    ],
    [
     "あいさつの<ruby>途中<rt>とちゅう</rt></ruby>",
     "During the farewell"
    ],
    [
     "<ruby>用件<rt>ようけん</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby><ruby>前<rt>まえ</rt></ruby>",
     "Before hearing the request"
    ],
    [
     "<ruby>最後<rt>さいご</rt></ruby>まで<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>対応<rt>たいおう</rt></ruby>し、<ruby>静か<rt>しずか</rt></ruby>に<ruby>受話器<rt>じゅわき</rt></ruby>を<ruby>置き<rt>おき</rt></ruby>ます。",
     "Stay courteous to the end and replace the handset gently."
    ]
   ],
   [
    [
     "<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>がいません。<ruby>折り返し<rt>おりかえし</rt></ruby>の<ruby>電話<rt>でんわ</rt></ruby>に<ruby>必要<rt>ひつよう</rt></ruby>なメモはどれですか。",
     "The requested employee is away. Which note helps them call back?"
    ],
    [
     "<ruby>氏名<rt>しめい</rt></ruby>、<ruby>電話番号<rt>でんわばんごう</rt></ruby>、<ruby>用件<rt>ようけん</rt></ruby>、<ruby>希望<rt>きぼう</rt></ruby><ruby>時刻<rt>じこく</rt></ruby>",
     "Name, phone, message and preferred time"
    ],
    [
     "<ruby>声<rt>こえ</rt></ruby>の<ruby>大き<rt>おおき</rt></ruby>さだけ",
     "Voice volume only"
    ],
    [
     "<ruby>部屋<rt>へや</rt></ruby>の<ruby>景色<rt>けしき</rt></ruby>だけ",
     "Room view only"
    ],
    [
     "<ruby>数字<rt>すうじ</rt></ruby>を<ruby>復唱<rt>ふくしょう</rt></ruby>し、<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>にメモを<ruby>渡し<rt>わたし</rt></ruby>ます。",
     "Read the digits back and pass the message on."
    ]
   ],
   [
    [
     "<ruby>苦情<rt>くじょう</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby><ruby>時<rt>とき</rt></ruby>、<ruby>避ける<rt>さける</rt></ruby>ことはどれですか。",
     "What should you avoid when handling a complaint?"
    ],
    [
     "すぐに<ruby>言い訳<rt>いいわけ</rt></ruby>をする",
     "Make excuses immediately"
    ],
    [
     "<ruby>最後<rt>さいご</rt></ruby>まで<ruby>聞く<rt>きく</rt></ruby>",
     "Listen fully"
    ],
    [
     "<ruby>内容<rt>ないよう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>する",
     "Confirm details"
    ],
    [
     "<ruby>言い訳<rt>いいわけ</rt></ruby>をせずに<ruby>受け止め<rt>うけとめ</rt></ruby>、<ruby>迷惑<rt>めいわく</rt></ruby>をかけたことをわびます。",
     "Listen without excuses and apologize for the inconvenience."
    ]
   ],
   [
    [
     "<ruby>外<rt>そと</rt></ruby>からの<ruby>電話<rt>でんわ</rt></ruby>を<ruby>取っ<rt>とっ</rt></ruby>たばかりです。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You have just picked up an outside call. Which option fits?"
    ],
    [
     "<ruby>名乗る<rt>なのる</rt></ruby>",
     "Identify yourself"
    ],
    [
     "<ruby>保留<rt>ほりゅう</rt></ruby>にする",
     "Put on hold"
    ],
    [
     "<ruby>復唱<rt>ふくしょう</rt></ruby>する",
     "Repeat back"
    ],
    [
     "<ruby>施設<rt>しせつ</rt></ruby><ruby>名<rt>めい</rt></ruby>を<ruby>伝え<rt>つたえ</rt></ruby>、<ruby>安心<rt>あんしん</rt></ruby>してもらいます。",
     "State the hotel name to reassure the caller."
    ]
   ],
   [
    [
     "<ruby>予約<rt>よやく</rt></ruby>を<ruby>調べる<rt>しらべる</rt></ruby><ruby>間<rt>あいだ</rt></ruby>、<ruby>電話<rt>でんわ</rt></ruby>で<ruby>待っ<rt>まっ</rt></ruby>ていただく<ruby>許可<rt>きょか</rt></ruby>を<ruby>得<rt>え</rt></ruby>ました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You have permission to pause a call to check a booking. Which option fits?"
    ],
    [
     "<ruby>保留<rt>ほりゅう</rt></ruby>にする",
     "Put on hold"
    ],
    [
     "<ruby>復唱<rt>ふくしょう</rt></ruby>する",
     "Repeat back"
    ],
    [
     "<ruby>名乗る<rt>なのる</rt></ruby>",
     "Identify yourself"
    ],
    [
     "<ruby>周り<rt>まわり</rt></ruby>の<ruby>会話<rt>かいわ</rt></ruby>が<ruby>聞こえ<rt>きこえ</rt></ruby>ないようにします。",
     "Prevent the caller from hearing nearby conversations."
    ]
   ],
   [
    [
     "<ruby>電話番号<rt>でんわばんごう</rt></ruby>の<ruby>最後<rt>さいご</rt></ruby>が12か21か、<ruby>間違え<rt>まちがえ</rt></ruby>ないようにします。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You want to make sure the number ends in 12 or 21. Which option fits?"
    ],
    [
     "<ruby>復唱<rt>ふくしょう</rt></ruby>する",
     "Repeat back"
    ],
    [
     "<ruby>名乗る<rt>なのる</rt></ruby>",
     "Identify yourself"
    ],
    [
     "<ruby>保留<rt>ほりゅう</rt></ruby>にする",
     "Put on hold"
    ],
    [
     "<ruby>数字<rt>すうじ</rt></ruby>を<ruby>読み上げ<rt>よみあげ</rt></ruby>て<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Read back the digits for confirmation."
    ]
   ],
   [
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby>を<ruby>間違え<rt>まちがえ</rt></ruby>てしまい、まずおわびします。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You made an order error and need to apologize first. Which option fits?"
    ],
    [
     "<ruby>申し訳<rt>もうしわけ</rt></ruby>ございません",
     "I am very sorry"
    ],
    [
     "<ruby>少々<rt>しょうしょう</rt></ruby>お<ruby>待ち<rt>まち</rt></ruby>ください",
     "Please wait a moment"
    ],
    [
     "お<ruby>待た<rt>また</rt></ruby>せいたしました",
     "Thank you for waiting"
    ],
    [
     "<ruby>迷惑<rt>めいわく</rt></ruby>をかけたことをわびます。",
     "Acknowledge the inconvenience."
    ]
   ],
   [
    [
     "これから<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>を<ruby>呼び<rt>よび</rt></ruby>ます。<ruby>待っ<rt>まっ</rt></ruby>てほしいと<ruby>伝え<rt>つたえ</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You are about to call a colleague over and need the guest to wait. Which option fits?"
    ],
    [
     "<ruby>少々<rt>しょうしょう</rt></ruby>お<ruby>待ち<rt>まち</rt></ruby>ください",
     "Please wait a moment"
    ],
    [
     "お<ruby>待た<rt>また</rt></ruby>せいたしました",
     "Thank you for waiting"
    ],
    [
     "<ruby>申し訳<rt>もうしわけ</rt></ruby>ございません",
     "I am very sorry"
    ],
    [
     "<ruby>待つ<rt>まつ</rt></ruby><ruby>前<rt>まえ</rt></ruby>のお<ruby>願い<rt>ねがい</rt></ruby>です。",
     "Make the request before the wait."
    ]
   ],
   [
    [
     "<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>が<ruby>戻り<rt>もどり</rt></ruby>、<ruby>保留<rt>ほりゅう</rt></ruby>を<ruby>解除<rt>かいじょ</rt></ruby>しました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "The colleague is back and you have taken the caller off hold. Which option fits?"
    ],
    [
     "お<ruby>待た<rt>また</rt></ruby>せいたしました",
     "Thank you for waiting"
    ],
    [
     "<ruby>申し訳<rt>もうしわけ</rt></ruby>ございません",
     "I am very sorry"
    ],
    [
     "<ruby>少々<rt>しょうしょう</rt></ruby>お<ruby>待ち<rt>まち</rt></ruby>ください",
     "Please wait a moment"
    ],
    [
     "<ruby>待っ<rt>まっ</rt></ruby>ていただいた<ruby>後<rt>あと</rt></ruby>の<ruby>言葉<rt>ことば</rt></ruby>です。",
     "Acknowledge the time already spent waiting."
    ]
   ],
   [
    [
     "「<ruby>声<rt>こえ</rt></ruby>だけで<ruby>用件<rt>ようけん</rt></ruby>を<ruby>聞い<rt>きい</rt></ruby>たり、<ruby>注文<rt>ちゅうもん</rt></ruby>を<ruby>受け<rt>うけ</rt></ruby>たりする<ruby>仕事<rt>しごと</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Handling inquiries and orders over the phone”?"
    ],
    [
     "<ruby>電話<rt>でんわ</rt></ruby><ruby>応対<rt>おうたい</rt></ruby>",
     "Phone etiquette"
    ],
    [
     "<ruby>取り次ぎ<rt>とりつぎ</rt></ruby>",
     "Call transfer"
    ],
    [
     "<ruby>苦情<rt>くじょう</rt></ruby>",
     "Complaint"
    ],
    [
     "<ruby>電話<rt>でんわ</rt></ruby><ruby>応対<rt>おうたい</rt></ruby>は「<ruby>声<rt>こえ</rt></ruby>だけで<ruby>用件<rt>ようけん</rt></ruby>を<ruby>聞い<rt>きい</rt></ruby>たり、<ruby>注文<rt>ちゅうもん</rt></ruby>を<ruby>受け<rt>うけ</rt></ruby>たりする<ruby>仕事<rt>しごと</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Phone etiquette — Handling inquiries and orders over the phone."
    ]
   ],
   [
    [
     "「<ruby>電話<rt>でんわ</rt></ruby>を<ruby>受け<rt>うけ</rt></ruby>てから<ruby>別<rt>べつ</rt></ruby>の<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>につなぐこと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Connecting a caller to the appropriate colleague”?"
    ],
    [
     "<ruby>取り次ぎ<rt>とりつぎ</rt></ruby>",
     "Call transfer"
    ],
    [
     "<ruby>受話器<rt>じゅわき</rt></ruby>",
     "Handset"
    ],
    [
     "<ruby>上司<rt>じょうし</rt></ruby>",
     "Supervisor"
    ],
    [
     "<ruby>取り次ぎ<rt>とりつぎ</rt></ruby>は「<ruby>電話<rt>でんわ</rt></ruby>を<ruby>受け<rt>うけ</rt></ruby>てから<ruby>別<rt>べつ</rt></ruby>の<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>につなぐこと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Call transfer — Connecting a caller to the appropriate colleague."
    ]
   ],
   [
    [
     "「<ruby>固定<rt>こてい</rt></ruby><ruby>電話<rt>でんわ</rt></ruby>で<ruby>耳<rt>みみ</rt></ruby>に<ruby>当て<rt>あて</rt></ruby>て<ruby>話す<rt>はなす</rt></ruby><ruby>部分<rt>ぶぶん</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The part of a desk phone held to the ear”?"
    ],
    [
     "<ruby>受話器<rt>じゅわき</rt></ruby>",
     "Handset"
    ],
    [
     "<ruby>苦情<rt>くじょう</rt></ruby>",
     "Complaint"
    ],
    [
     "<ruby>報告<rt>ほうこく</rt></ruby>",
     "Report"
    ],
    [
     "<ruby>受話器<rt>じゅわき</rt></ruby>は「<ruby>固定<rt>こてい</rt></ruby><ruby>電話<rt>でんわ</rt></ruby>で<ruby>耳<rt>みみ</rt></ruby>に<ruby>当て<rt>あて</rt></ruby>て<ruby>話す<rt>はなす</rt></ruby><ruby>部分<rt>ぶぶん</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Handset — The part of a desk phone held to the ear."
    ]
   ],
   [
    [
     "「サービスへの<ruby>不満<rt>ふまん</rt></ruby>を<ruby>伝える<rt>つたえる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Expressing dissatisfaction with a service”?"
    ],
    [
     "<ruby>苦情<rt>くじょう</rt></ruby>",
     "Complaint"
    ],
    [
     "<ruby>上司<rt>じょうし</rt></ruby>",
     "Supervisor"
    ],
    [
     "<ruby>記録<rt>きろく</rt></ruby>",
     "Record"
    ],
    [
     "<ruby>苦情<rt>くじょう</rt></ruby>は「サービスへの<ruby>不満<rt>ふまん</rt></ruby>を<ruby>伝える<rt>つたえる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Complaint — Expressing dissatisfaction with a service."
    ]
   ],
   [
    [
     "「<ruby>仕事<rt>しごと</rt></ruby>の<ruby>指示<rt>しじ</rt></ruby>を<ruby>出す<rt>だす</rt></ruby>、<ruby>自分<rt>じぶん</rt></ruby>より<ruby>立場<rt>たちば</rt></ruby>が<ruby>上<rt>うえ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The person above you who directs your work”?"
    ],
    [
     "<ruby>上司<rt>じょうし</rt></ruby>",
     "Supervisor"
    ],
    [
     "<ruby>報告<rt>ほうこく</rt></ruby>",
     "Report"
    ],
    [
     "<ruby>謝罪<rt>しゃざい</rt></ruby>",
     "Apology"
    ],
    [
     "<ruby>上司<rt>じょうし</rt></ruby>は「<ruby>仕事<rt>しごと</rt></ruby>の<ruby>指示<rt>しじ</rt></ruby>を<ruby>出す<rt>だす</rt></ruby>、<ruby>自分<rt>じぶん</rt></ruby>より<ruby>立場<rt>たちば</rt></ruby>が<ruby>上<rt>うえ</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Supervisor — The person above you who directs your work."
    ]
   ],
   [
    [
     "「<ruby>起き<rt>おき</rt></ruby>たことを<ruby>責任<rt>せきにん</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>伝える<rt>つたえる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Informing a supervisor of what happened”?"
    ],
    [
     "<ruby>報告<rt>ほうこく</rt></ruby>",
     "Report"
    ],
    [
     "<ruby>記録<rt>きろく</rt></ruby>",
     "Record"
    ],
    [
     "<ruby>電話<rt>でんわ</rt></ruby><ruby>応対<rt>おうたい</rt></ruby>",
     "Phone etiquette"
    ],
    [
     "<ruby>報告<rt>ほうこく</rt></ruby>は「<ruby>起き<rt>おき</rt></ruby>たことを<ruby>責任<rt>せきにん</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>伝える<rt>つたえる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Report — Informing a supervisor of what happened."
    ]
   ],
   [
    [
     "「<ruby>後<rt>あと</rt></ruby>で<ruby>分かる<rt>わかる</rt></ruby>ように<ruby>用件<rt>ようけん</rt></ruby>を<ruby>書い<rt>かい</rt></ruby>て<ruby>残す<rt>のこす</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Writing down details for future reference”?"
    ],
    [
     "<ruby>記録<rt>きろく</rt></ruby>",
     "Record"
    ],
    [
     "<ruby>謝罪<rt>しゃざい</rt></ruby>",
     "Apology"
    ],
    [
     "<ruby>取り次ぎ<rt>とりつぎ</rt></ruby>",
     "Call transfer"
    ],
    [
     "<ruby>記録<rt>きろく</rt></ruby>は「<ruby>後<rt>あと</rt></ruby>で<ruby>分かる<rt>わかる</rt></ruby>ように<ruby>用件<rt>ようけん</rt></ruby>を<ruby>書い<rt>かい</rt></ruby>て<ruby>残す<rt>のこす</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Record — Writing down details for future reference."
    ]
   ],
   [
    [
     "「<ruby>迷惑<rt>めいわく</rt></ruby>をかけたことをわびること」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Expressing regret for inconvenience caused”?"
    ],
    [
     "<ruby>謝罪<rt>しゃざい</rt></ruby>",
     "Apology"
    ],
    [
     "<ruby>電話<rt>でんわ</rt></ruby><ruby>応対<rt>おうたい</rt></ruby>",
     "Phone etiquette"
    ],
    [
     "<ruby>受話器<rt>じゅわき</rt></ruby>",
     "Handset"
    ],
    [
     "<ruby>謝罪<rt>しゃざい</rt></ruby>は「<ruby>迷惑<rt>めいわく</rt></ruby>をかけたことをわびること」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Apology — Expressing regret for inconvenience caused."
    ]
   ]
  ],
  "base": 6,
  "terms": 12
 },
 {
  "title": [
   "レストランサービス",
   "Restaurant service"
  ],
  "p": "52–56",
  "v": [
   [
    "<ruby>服装<rt>ふくそう</rt></ruby>",
    "Clothing"
   ],
   [
    "<ruby>清潔<rt>せいけつ</rt></ruby>",
    "Cleanliness"
   ],
   [
    "<ruby>提供<rt>ていきょう</rt></ruby>",
    "Serving"
   ],
   [
    "<ruby>配膳<rt>はいぜん</rt></ruby>",
    "Serving dishes"
   ],
   [
    "<ruby>注文<rt>ちゅうもん</rt></ruby>",
    "Order"
   ],
   [
    "おすすめ",
    "Recommendation"
   ],
   [
    "<ruby>食器<rt>しょっき</rt></ruby>",
    "Tableware"
   ],
   [
    "ウェルカムドリンク",
    "Welcome drink"
   ],
   [
    "メインディッシュ",
    "Main course"
   ]
  ],
  "q": [
   [
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>は「<ruby>甘く<rt>あまく</rt></ruby>ない<ruby>冷たい<rt>つめたい</rt></ruby><ruby>飲み物<rt>のみもの</rt></ruby>がいいです」と<ruby>言い<rt>いい</rt></ruby>ました。<ruby>何を<rt>なにを</rt></ruby>すすめますか。",
     "A guest wants a cold drink without sweetness. What do you recommend?"
    ],
    [
     "<ruby>砂糖<rt>さとう</rt></ruby>なしのアイスティー",
     "Unsweetened iced tea"
    ],
    [
     "<ruby>温かい<rt>あたたかい</rt></ruby><ruby>紅茶<rt>こうちゃ</rt></ruby>",
     "Hot tea"
    ],
    [
     "<ruby>甘い<rt>あまい</rt></ruby>ジュース",
     "Sweet juice"
    ],
    [
     "<ruby>笑顔<rt>えがお</rt></ruby>であいさつをして、<ruby>好み<rt>このみ</rt></ruby>や<ruby>希望<rt>きぼう</rt></ruby>を<ruby>聞き<rt>きき</rt></ruby>、<ruby>合う<rt>あう</rt></ruby>ものを<ruby>提案<rt>ていあん</rt></ruby>します。",
     "Greet with a smile, listen for preferences and suggest a suitable option."
    ]
   ],
   [
    [
     "<ruby>水<rt>みず</rt></ruby>を<ruby>出す<rt>だす</rt></ruby><ruby>時<rt>とき</rt></ruby>、グラスのどこを<ruby>持ち<rt>もち</rt></ruby>ますか。",
     "Where do you hold a water glass when serving?"
    ],
    [
     "<ruby>下半分<rt>したはんぶん</rt></ruby>",
     "Lower half"
    ],
    [
     "<ruby>飲み口<rt>のみくち</rt></ruby>",
     "Rim"
    ],
    [
     "<ruby>内側<rt>うちがわ</rt></ruby>",
     "Inside"
    ],
    [
     "<ruby>口<rt>くち</rt></ruby>が<ruby>付く<rt>つく</rt></ruby><ruby>所<rt>ところ</rt></ruby>に<ruby>触れ<rt>ふれ</rt></ruby>ず、<ruby>音<rt>おと</rt></ruby>を<ruby>立て<rt>たて</rt></ruby>ないように<ruby>置き<rt>おき</rt></ruby>ます。",
     "Avoid touching the drinking edge and set it down quietly."
    ]
   ],
   [
    [
     "<ruby>料理<rt>りょうり</rt></ruby>の<ruby>皿<rt>さら</rt></ruby>を<ruby>運ぶ<rt>はこぶ</rt></ruby><ruby>時<rt>とき</rt></ruby>に<ruby>正しい<rt>ただしい</rt></ruby>ことはどれですか。",
     "Which is correct when carrying a plate?"
    ],
    [
     "<ruby>親指<rt>おやゆび</rt></ruby>が<ruby>料理<rt>りょうり</rt></ruby>に<ruby>触れ<rt>ふれ</rt></ruby>ないようにする",
     "Keep your thumb away from food"
    ],
    [
     "<ruby>皿<rt>さら</rt></ruby>を<ruby>傾ける<rt>かたむける</rt></ruby>",
     "Tilt the plate"
    ],
    [
     "<ruby>料理<rt>りょうり</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>に<ruby>指<rt>ゆび</rt></ruby>を<ruby>置く<rt>おく</rt></ruby>",
     "Rest a finger on the food"
    ],
    [
     "<ruby>配膳<rt>はいぜん</rt></ruby>では<ruby>料理<rt>りょうり</rt></ruby>を<ruby>清潔<rt>せいけつ</rt></ruby>に<ruby>保ち<rt>たもち</rt></ruby>、<ruby>盛り付け<rt>もりつけ</rt></ruby>を<ruby>崩さ<rt>くずさ</rt></ruby>ずに<ruby>運び<rt>はこび</rt></ruby>ます。",
     "Keep food clean and preserve its presentation."
    ]
   ],
   [
    [
     "<ruby>食事<rt>しょくじ</rt></ruby>を<ruby>出す<rt>だす</rt></ruby><ruby>人<rt>ひと</rt></ruby>の<ruby>身だしなみ<rt>みだしなみ</rt></ruby>はどれですか。",
     "Which grooming suits food service?"
    ],
    [
     "<ruby>髪<rt>かみ</rt></ruby>を<ruby>整え<rt>ととのえ</rt></ruby>、<ruby>爪<rt>つめ</rt></ruby>を<ruby>短く<rt>みじかく</rt></ruby>する",
     "Tidy hair and short nails"
    ],
    [
     "<ruby>強い<rt>つよい</rt></ruby><ruby>香水<rt>こうすい</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby>",
     "Wear strong perfume"
    ],
    [
     "<ruby>汚れ<rt>よごれ</rt></ruby>た<ruby>制服<rt>せいふく</rt></ruby>を<ruby>着る<rt>きる</rt></ruby>",
     "Wear a stained uniform"
    ],
    [
     "<ruby>清潔<rt>せいけつ</rt></ruby>な<ruby>服装<rt>ふくそう</rt></ruby>で、<ruby>料理<rt>りょうり</rt></ruby>の<ruby>香り<rt>かおり</rt></ruby>を<ruby>邪魔<rt>じゃま</rt></ruby>しないようにします。",
     "Wear clean clothing and avoid interfering with food aromas."
    ]
   ],
   [
    [
     "<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>途中<rt>とちゅう</rt></ruby>で<ruby>お客様<rt>おきゃくさま</rt></ruby>がメニューを<ruby>見<rt>み</rt></ruby>ています。どうしますか。",
     "A diner is looking at the menu mid-meal. What should you do?"
    ],
    [
     "<ruby>様子<rt>ようす</rt></ruby>を<ruby>見<rt>み</rt></ruby>て<ruby>追加<rt>ついか</rt></ruby>の<ruby>希望<rt>きぼう</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Choose a suitable moment to ask about further orders"
    ],
    [
     "<ruby>勝手<rt>かって</rt></ruby>に<ruby>料理<rt>りょうり</rt></ruby>を<ruby>出す<rt>だす</rt></ruby>",
     "Bring food without asking"
    ],
    [
     "メニューを<ruby>取り上げる<rt>とりあげる</rt></ruby>",
     "Take away the menu"
    ],
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>の<ruby>様子<rt>ようす</rt></ruby>と<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>進み<rt>すすみ</rt></ruby><ruby>方<rt>かた</rt></ruby>に<ruby>合わせ<rt>あわせ</rt></ruby>て<ruby>声<rt>こえ</rt></ruby>をかけます。",
     "Time your approach according to the diner’s cues and progress."
    ]
   ],
   [
    [
     "コースの<ruby>中心<rt>ちゅうしん</rt></ruby>になる<ruby>料理<rt>りょうり</rt></ruby>はどれですか。",
     "Which dish is the centerpiece of a course meal?"
    ],
    [
     "メインディッシュ",
     "Main course"
    ],
    [
     "ウェルカムドリンク",
     "Welcome drink"
    ],
    [
     "<ruby>食後<rt>しょくご</rt></ruby>のコーヒー",
     "After-dinner coffee"
    ],
    [
     "メインの<ruby>前後<rt>ぜんご</rt></ruby>も<ruby>料理<rt>りょうり</rt></ruby>の<ruby>順番<rt>じゅんばん</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>して<ruby>配膳<rt>はいぜん</rt></ruby>します。",
     "Check the serving sequence before and after the main course."
    ]
   ],
   [
    [
     "<ruby>教科<rt>きょうか</rt></ruby><ruby>書<rt>しょ</rt></ruby>の<ruby>洋食<rt>ようしょく</rt></ruby>サービスで、<ruby>料理<rt>りょうり</rt></ruby>を<ruby>出す<rt>だす</rt></ruby><ruby>側<rt>がわ</rt></ruby>は？",
     "Which side is used for food in the textbook’s Western service?"
    ],
    [
     "<ruby>左側<rt>ひだりがわ</rt></ruby>から",
     "From the left"
    ],
    [
     "<ruby>右側<rt>みぎがわ</rt></ruby>から",
     "From the right"
    ],
    [
     "<ruby>正面<rt>しょうめん</rt></ruby>を<ruby>お客様<rt>おきゃくさま</rt></ruby>に<ruby>向ける<rt>むける</rt></ruby>",
     "Face the dish toward the guest"
    ],
    [
     "<ruby>基本<rt>きほん</rt></ruby>は<ruby>料理<rt>りょうり</rt></ruby>が<ruby>左<rt>ひだり</rt></ruby>、<ruby>飲み物<rt>のみもの</rt></ruby>が<ruby>右<rt>みぎ</rt></ruby>です。",
     "The text pairs food with the left and drinks with the right."
    ]
   ],
   [
    [
     "<ruby>教科<rt>きょうか</rt></ruby><ruby>書<rt>しょ</rt></ruby>の<ruby>洋食<rt>ようしょく</rt></ruby>サービスで、<ruby>飲み物<rt>のみもの</rt></ruby>を<ruby>出す<rt>だす</rt></ruby><ruby>側<rt>がわ</rt></ruby>は？",
     "Which side is used to serve drinks in that Western service?"
    ],
    [
     "<ruby>右側<rt>みぎがわ</rt></ruby>から",
     "From the right"
    ],
    [
     "<ruby>正面<rt>しょうめん</rt></ruby>を<ruby>お客様<rt>おきゃくさま</rt></ruby>に<ruby>向ける<rt>むける</rt></ruby>",
     "Face the dish toward the guest"
    ],
    [
     "<ruby>左側<rt>ひだりがわ</rt></ruby>から",
     "From the left"
    ],
    [
     "グラスは<ruby>下<rt>した</rt></ruby>の<ruby>方<rt>ほう</rt></ruby>を<ruby>持ち<rt>もち</rt></ruby>ます。",
     "Hold the lower part of the glass as you serve."
    ]
   ],
   [
    [
     "<ruby>盛り付け<rt>もりつけ</rt></ruby>の<ruby>向き<rt>むき</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>しました。<ruby>皿<rt>さら</rt></ruby>の<ruby>向き<rt>むき</rt></ruby>は？",
     "You checked the presentation. How should you orient the plate?"
    ],
    [
     "<ruby>正面<rt>しょうめん</rt></ruby>を<ruby>お客様<rt>おきゃくさま</rt></ruby>に<ruby>向ける<rt>むける</rt></ruby>",
     "Face the dish toward the guest"
    ],
    [
     "<ruby>左側<rt>ひだりがわ</rt></ruby>から",
     "From the left"
    ],
    [
     "<ruby>右側<rt>みぎがわ</rt></ruby>から",
     "From the right"
    ],
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>から<ruby>見<rt>み</rt></ruby>て<ruby>料理<rt>りょうり</rt></ruby>が<ruby>正面<rt>しょうめん</rt></ruby>になります。",
     "Present the best view to the diner."
    ]
   ],
   [
    [
     "<ruby>長い<rt>ながい</rt></ruby><ruby>髪<rt>かみ</rt></ruby>が<ruby>料理<rt>りょうり</rt></ruby>に<ruby>触れ<rt>ふれ</rt></ruby>そうです。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Long hair may touch food. Which option fits?"
    ],
    [
     "<ruby>髪<rt>かみ</rt></ruby>をまとめる",
     "Tie hair back"
    ],
    [
     "<ruby>制服<rt>せいふく</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>",
     "Adjust the uniform"
    ],
    [
     "<ruby>装飾品<rt>そうしょくひん</rt></ruby>を<ruby>外す<rt>はずす</rt></ruby>",
     "Remove jewelry"
    ],
    [
     "ヘアネットやヘアバンドも<ruby>使え<rt>つかえ</rt></ruby>ます。",
     "A hairnet or headband can help."
    ]
   ],
   [
    [
     "<ruby>上着<rt>うわぎ</rt></ruby>のボタンが<ruby>開き<rt>ひらき</rt></ruby>、しわもあります。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Your jacket is wrinkled and unbuttoned. Which option fits?"
    ],
    [
     "<ruby>制服<rt>せいふく</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>",
     "Adjust the uniform"
    ],
    [
     "<ruby>装飾品<rt>そうしょくひん</rt></ruby>を<ruby>外す<rt>はずす</rt></ruby>",
     "Remove jewelry"
    ],
    [
     "<ruby>髪<rt>かみ</rt></ruby>をまとめる",
     "Tie hair back"
    ],
    [
     "しわを<ruby>取り<rt>とり</rt></ruby>、ボタンを<ruby>全部<rt>ぜんぶ</rt></ruby>とめます。",
     "Remove creases and fasten all buttons."
    ]
   ],
   [
    [
     "<ruby>派手<rt>はで</rt></ruby>な<ruby>時<rt>とき</rt></ruby><ruby>計<rt>けい</rt></ruby>と<ruby>指輪<rt>ゆびわ</rt></ruby>を<ruby>着け<rt>つけ</rt></ruby>て<ruby>出勤<rt>しゅっきん</rt></ruby>しました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You arrive wearing a flashy watch and ring. Which option fits?"
    ],
    [
     "<ruby>装飾品<rt>そうしょくひん</rt></ruby>を<ruby>外す<rt>はずす</rt></ruby>",
     "Remove jewelry"
    ],
    [
     "<ruby>髪<rt>かみ</rt></ruby>をまとめる",
     "Tie hair back"
    ],
    [
     "<ruby>制服<rt>せいふく</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>",
     "Adjust the uniform"
    ],
    [
     "<ruby>接客<rt>せっきゃく</rt></ruby>では<ruby>目立つ<rt>めだつ</rt></ruby><ruby>時<rt>とき</rt></ruby><ruby>計<rt>けい</rt></ruby>やアクセサリーを<ruby>避け<rt>さけ</rt></ruby>ます。",
     "Avoid conspicuous watches and accessories."
    ]
   ],
   [
    [
     "<ruby>入口<rt>いりぐち</rt></ruby>に<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>見え<rt>みえ</rt></ruby>ました。まだ<ruby>声<rt>こえ</rt></ruby>をかけられていません。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A diner appears at the entrance and has not spoken yet. Which option fits?"
    ],
    [
     "<ruby>自分<rt>じぶん</rt></ruby>からあいさつする",
     "Greet first"
    ],
    [
     "<ruby>口<rt>くち</rt></ruby>の<ruby>両端<rt>りょうたん</rt></ruby>を<ruby>上げる<rt>あげる</rt></ruby>",
     "Lift both corners of the mouth"
    ],
    [
     "<ruby>好み<rt>このみ</rt></ruby>に<ruby>合う<rt>あう</rt></ruby><ruby>飲み物<rt>のみもの</rt></ruby>を<ruby>提案<rt>ていあん</rt></ruby>する",
     "Suggest a drink to taste"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>の<ruby>目<rt>め</rt></ruby>を<ruby>見<rt>み</rt></ruby>て<ruby>明るく<rt>あかるく</rt></ruby><ruby>迎え<rt>むかえ</rt></ruby>ます。",
     "Make eye contact and greet them warmly."
    ]
   ],
   [
    [
     "<ruby>自然<rt>しぜん</rt></ruby>な<ruby>笑顔<rt>えがお</rt></ruby>を<ruby>作る<rt>つくる</rt></ruby><ruby>練習<rt>れんしゅう</rt></ruby>です。<ruby>口<rt>くち</rt></ruby>と<ruby>目<rt>め</rt></ruby>の<ruby>動き<rt>うごき</rt></ruby>は？",
     "Practicing a natural smile, what should you do with your mouth and eyes?"
    ],
    [
     "<ruby>口<rt>くち</rt></ruby>の<ruby>両端<rt>りょうたん</rt></ruby>を<ruby>上げる<rt>あげる</rt></ruby>",
     "Lift both corners of the mouth"
    ],
    [
     "<ruby>好み<rt>このみ</rt></ruby>に<ruby>合う<rt>あう</rt></ruby><ruby>飲み物<rt>のみもの</rt></ruby>を<ruby>提案<rt>ていあん</rt></ruby>する",
     "Suggest a drink to taste"
    ],
    [
     "<ruby>自分<rt>じぶん</rt></ruby>からあいさつする",
     "Greet first"
    ],
    [
     "<ruby>目じり<rt>めじり</rt></ruby>も<ruby>少し<rt>すこし</rt></ruby><ruby>下げ<rt>さげ</rt></ruby>て<ruby>優しい<rt>やさしい</rt></ruby><ruby>表情<rt>ひょうじょう</rt></ruby>にします。",
     "Soften the outer corners of your eyes as well."
    ]
   ],
   [
    [
     "<ruby>魚<rt>さかな</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>を<ruby>選ん<rt>えらん</rt></ruby>だ<ruby>方<rt>ほう</rt></ruby>が、<ruby>合う<rt>あう</rt></ruby><ruby>飲み物<rt>のみもの</rt></ruby>を<ruby>探し<rt>さがし</rt></ruby>ています。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A diner wants a drink to accompany their fish. Which option fits?"
    ],
    [
     "<ruby>好み<rt>このみ</rt></ruby>に<ruby>合う<rt>あう</rt></ruby><ruby>飲み物<rt>のみもの</rt></ruby>を<ruby>提案<rt>ていあん</rt></ruby>する",
     "Suggest a drink to taste"
    ],
    [
     "<ruby>自分<rt>じぶん</rt></ruby>からあいさつする",
     "Greet first"
    ],
    [
     "<ruby>口<rt>くち</rt></ruby>の<ruby>両端<rt>りょうたん</rt></ruby>を<ruby>上げる<rt>あげる</rt></ruby>",
     "Lift both corners of the mouth"
    ],
    [
     "<ruby>希望<rt>きぼう</rt></ruby>や<ruby>予算<rt>よさん</rt></ruby>を<ruby>聞い<rt>きい</rt></ruby>て<ruby>料理<rt>りょうり</rt></ruby>に<ruby>合う<rt>あう</rt></ruby><ruby>物<rt>もの</rt></ruby>を<ruby>選び<rt>えらび</rt></ruby>ます。",
     "Ask preferences and budget before suggesting a pairing."
    ]
   ],
   [
    [
     "<ruby>手<rt>て</rt></ruby>に<ruby>派手<rt>はで</rt></ruby>なネイルアートがあり、<ruby>爪<rt>つめ</rt></ruby>も<ruby>伸び<rt>のび</rt></ruby>ています。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You have long nails with bright nail art. Which option fits?"
    ],
    [
     "<ruby>爪<rt>つめ</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>",
     "Tidy your nails"
    ],
    [
     "<ruby>顔<rt>かお</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>",
     "Attend to facial grooming"
    ],
    [
     "<ruby>靴<rt>くつ</rt></ruby>をきれいにする",
     "Clean your shoes"
    ],
    [
     "<ruby>派手<rt>はで</rt></ruby>なマニキュアを<ruby>避け<rt>さけ</rt></ruby>て<ruby>短く<rt>みじかく</rt></ruby><ruby>清潔<rt>せいけつ</rt></ruby>にします。",
     "Keep nails short and clean and avoid bright polish."
    ]
   ],
   [
    [
     "<ruby>出勤<rt>しゅっきん</rt></ruby><ruby>前<rt>まえ</rt></ruby>にひげと<ruby>化粧<rt>けしょう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。どの<ruby>身だしなみ<rt>みだしなみ</rt></ruby>ですか。",
     "You check shaving and makeup before a shift. Which grooming area is this?"
    ],
    [
     "<ruby>顔<rt>かお</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>",
     "Attend to facial grooming"
    ],
    [
     "<ruby>靴<rt>くつ</rt></ruby>をきれいにする",
     "Clean your shoes"
    ],
    [
     "<ruby>爪<rt>つめ</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>",
     "Tidy your nails"
    ],
    [
     "<ruby>教科<rt>きょうか</rt></ruby><ruby>書<rt>しょ</rt></ruby>ではひげをそり、<ruby>化粧<rt>けしょう</rt></ruby>は<ruby>必要<rt>ひつよう</rt></ruby>なら<ruby>自然<rt>しぜん</rt></ruby>にします。",
     "The book advises shaving and keeping any makeup natural."
    ]
   ],
   [
    [
     "<ruby>雨<rt>あめ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>に<ruby>出勤<rt>しゅっきん</rt></ruby>し、<ruby>足元<rt>あしもと</rt></ruby>に<ruby>泥<rt>どろ</rt></ruby>が<ruby>付い<rt>つい</rt></ruby>ています。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You arrive in the rain with muddy footwear. Which option fits?"
    ],
    [
     "<ruby>靴<rt>くつ</rt></ruby>をきれいにする",
     "Clean your shoes"
    ],
    [
     "<ruby>爪<rt>つめ</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>",
     "Tidy your nails"
    ],
    [
     "<ruby>顔<rt>かお</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>",
     "Attend to facial grooming"
    ],
    [
     "<ruby>制服<rt>せいふく</rt></ruby>だけでなく<ruby>靴<rt>くつ</rt></ruby>の<ruby>汚れ<rt>よごれ</rt></ruby>も<ruby>落とし<rt>おとし</rt></ruby>ます。",
     "Remove dirt from footwear as well as clothing."
    ]
   ],
   [
    [
     "「<ruby>制服<rt>せいふく</rt></ruby>や<ruby>靴<rt>くつ</rt></ruby>など<ruby>身に<rt>みに</rt></ruby><ruby>着け<rt>つけ</rt></ruby>ているもの」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “What a person wears, including uniform and shoes”?"
    ],
    [
     "<ruby>服装<rt>ふくそう</rt></ruby>",
     "Clothing"
    ],
    [
     "<ruby>清潔<rt>せいけつ</rt></ruby>",
     "Cleanliness"
    ],
    [
     "<ruby>配膳<rt>はいぜん</rt></ruby>",
     "Serving dishes"
    ],
    [
     "<ruby>服装<rt>ふくそう</rt></ruby>は「<ruby>制服<rt>せいふく</rt></ruby>や<ruby>靴<rt>くつ</rt></ruby>など<ruby>身に<rt>みに</rt></ruby><ruby>着け<rt>つけ</rt></ruby>ているもの」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Clothing — What a person wears, including uniform and shoes."
    ]
   ],
   [
    [
     "「<ruby>汚れ<rt>よごれ</rt></ruby>がなくきれいな<ruby>状態<rt>じょうたい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A condition free of dirt”?"
    ],
    [
     "<ruby>清潔<rt>せいけつ</rt></ruby>",
     "Cleanliness"
    ],
    [
     "<ruby>提供<rt>ていきょう</rt></ruby>",
     "Serving"
    ],
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby>",
     "Order"
    ],
    [
     "<ruby>清潔<rt>せいけつ</rt></ruby>は「<ruby>汚れ<rt>よごれ</rt></ruby>がなくきれいな<ruby>状態<rt>じょうたい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Cleanliness — A condition free of dirt."
    ]
   ],
   [
    [
     "「サービスや<ruby>商品<rt>しょうひん</rt></ruby>を<ruby>お客様<rt>おきゃくさま</rt></ruby>に<ruby>出す<rt>だす</rt></ruby>こと<ruby>全体<rt>ぜんたい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The general act of offering a product or service to guests”?"
    ],
    [
     "<ruby>提供<rt>ていきょう</rt></ruby>",
     "Serving"
    ],
    [
     "<ruby>配膳<rt>はいぜん</rt></ruby>",
     "Serving dishes"
    ],
    [
     "おすすめ",
     "Recommendation"
    ],
    [
     "<ruby>提供<rt>ていきょう</rt></ruby>は「サービスや<ruby>商品<rt>しょうひん</rt></ruby>を<ruby>お客様<rt>おきゃくさま</rt></ruby>に<ruby>出す<rt>だす</rt></ruby>こと<ruby>全体<rt>ぜんたい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Serving — The general act of offering a product or service to guests."
    ]
   ],
   [
    [
     "「<ruby>料理<rt>りょうり</rt></ruby>を<ruby>席<rt>せき</rt></ruby>まで<ruby>運ん<rt>はこん</rt></ruby>で<ruby>並べる<rt>ならべる</rt></ruby><ruby>作業<rt>さぎょう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Carrying dishes to the table and setting them out”?"
    ],
    [
     "<ruby>配膳<rt>はいぜん</rt></ruby>",
     "Serving dishes"
    ],
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby>",
     "Order"
    ],
    [
     "<ruby>食器<rt>しょっき</rt></ruby>",
     "Tableware"
    ],
    [
     "<ruby>配膳<rt>はいぜん</rt></ruby>は「<ruby>料理<rt>りょうり</rt></ruby>を<ruby>席<rt>せき</rt></ruby>まで<ruby>運ん<rt>はこん</rt></ruby>で<ruby>並べる<rt>ならべる</rt></ruby><ruby>作業<rt>さぎょう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Serving dishes — Carrying dishes to the table and setting them out."
    ]
   ],
   [
    [
     "「<ruby>食べ<rt>たべ</rt></ruby>たい<ruby>料理<rt>りょうり</rt></ruby>を<ruby>選ん<rt>えらん</rt></ruby>で<ruby>店<rt>みせ</rt></ruby>に<ruby>頼む<rt>たのむ</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Asking the restaurant for selected dishes”?"
    ],
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby>",
     "Order"
    ],
    [
     "おすすめ",
     "Recommendation"
    ],
    [
     "ウェルカムドリンク",
     "Welcome drink"
    ],
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby>は「<ruby>食べ<rt>たべ</rt></ruby>たい<ruby>料理<rt>りょうり</rt></ruby>を<ruby>選ん<rt>えらん</rt></ruby>で<ruby>店<rt>みせ</rt></ruby>に<ruby>頼む<rt>たのむ</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Order — Asking the restaurant for selected dishes."
    ]
   ],
   [
    [
     "「<ruby>お客様<rt>おきゃくさま</rt></ruby>に<ruby>合う<rt>あう</rt></ruby>と<ruby>思っ<rt>おもっ</rt></ruby>てすすめる<ruby>品<rt>しな</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “An item suggested to fit a guest’s tastes”?"
    ],
    [
     "おすすめ",
     "Recommendation"
    ],
    [
     "<ruby>食器<rt>しょっき</rt></ruby>",
     "Tableware"
    ],
    [
     "メインディッシュ",
     "Main course"
    ],
    [
     "おすすめは「<ruby>お客様<rt>おきゃくさま</rt></ruby>に<ruby>合う<rt>あう</rt></ruby>と<ruby>思っ<rt>おもっ</rt></ruby>てすすめる<ruby>品<rt>しな</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Recommendation — An item suggested to fit a guest’s tastes."
    ]
   ],
   [
    [
     "「<ruby>料理<rt>りょうり</rt></ruby>を<ruby>入れる<rt>いれる</rt></ruby><ruby>皿<rt>さら</rt></ruby>やおわんなど」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Plates and bowls that hold food”?"
    ],
    [
     "<ruby>食器<rt>しょっき</rt></ruby>",
     "Tableware"
    ],
    [
     "ウェルカムドリンク",
     "Welcome drink"
    ],
    [
     "<ruby>服装<rt>ふくそう</rt></ruby>",
     "Clothing"
    ],
    [
     "<ruby>食器<rt>しょっき</rt></ruby>は「<ruby>料理<rt>りょうり</rt></ruby>を<ruby>入れる<rt>いれる</rt></ruby><ruby>皿<rt>さら</rt></ruby>やおわんなど」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Tableware — Plates and bowls that hold food."
    ]
   ],
   [
    [
     "「<ruby>歓迎<rt>かんげい</rt></ruby>のため<ruby>最初<rt>さいしょ</rt></ruby>に<ruby>出す<rt>だす</rt></ruby><ruby>飲み物<rt>のみもの</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A drink offered at the start to greet guests”?"
    ],
    [
     "ウェルカムドリンク",
     "Welcome drink"
    ],
    [
     "メインディッシュ",
     "Main course"
    ],
    [
     "<ruby>清潔<rt>せいけつ</rt></ruby>",
     "Cleanliness"
    ],
    [
     "ウェルカムドリンクは「<ruby>歓迎<rt>かんげい</rt></ruby>のため<ruby>最初<rt>さいしょ</rt></ruby>に<ruby>出す<rt>だす</rt></ruby><ruby>飲み物<rt>のみもの</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Welcome drink — A drink offered at the start to greet guests."
    ]
   ],
   [
    [
     "「コースの<ruby>中心<rt>ちゅうしん</rt></ruby>になる<ruby>一皿<rt>ひとさら</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The centerpiece of a course meal”?"
    ],
    [
     "メインディッシュ",
     "Main course"
    ],
    [
     "<ruby>服装<rt>ふくそう</rt></ruby>",
     "Clothing"
    ],
    [
     "<ruby>提供<rt>ていきょう</rt></ruby>",
     "Serving"
    ],
    [
     "メインディッシュは「コースの<ruby>中心<rt>ちゅうしん</rt></ruby>になる<ruby>一皿<rt>ひとさら</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Main course — The centerpiece of a course meal."
    ]
   ]
  ],
  "base": 6,
  "terms": 18
 },
 {
  "title": [
   "<ruby>和食<rt>わしょく</rt></ruby>と<ruby>洋食<rt>ようしょく</rt></ruby>",
   "Dining etiquette"
  ],
  "p": "57–61",
  "v": [
   [
    "<ruby>和食<rt>わしょく</rt></ruby>",
    "Japanese cuisine"
   ],
   [
    "<ruby>洋食<rt>ようしょく</rt></ruby>",
    "Western cuisine"
   ],
   [
    "<ruby>旬<rt>しゅん</rt></ruby>",
    "Peak season"
   ],
   [
    "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>",
    "Local production and consumption"
   ],
   [
    "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>",
    "One soup and three dishes"
   ],
   [
    "<ruby>前菜<rt>ぜんさい</rt></ruby>",
    "Appetizer"
   ],
   [
    "<ruby>主菜<rt>しゅさい</rt></ruby>",
    "Main dish"
   ],
   [
    "<ruby>副菜<rt>ふくさい</rt></ruby>",
    "Side dish"
   ],
   [
    "<ruby>会席料理<rt>かいせきりょうり</rt></ruby>",
    "Japanese course meal"
   ],
   [
    "シルバー",
    "Cutlery"
   ],
   [
    "<ruby>お造り<rt>おつくり</rt></ruby>",
    "Sashimi"
   ],
   [
    "<ruby>煮物<rt>にもの</rt></ruby>",
    "Simmered dish"
   ],
   [
    "<ruby>香の物<rt>こうのもの</rt></ruby>",
    "Pickles"
   ]
  ],
  "q": [
   [
    [
     "<ruby>和食<rt>わしょく</rt></ruby>の<ruby>朝ご飯<rt>あさごはん</rt></ruby>を<ruby>並べ<rt>ならべ</rt></ruby>ます。<ruby>お客様<rt>おきゃくさま</rt></ruby>から<ruby>見<rt>み</rt></ruby>て、<ruby>手前<rt>てまえ</rt></ruby>の<ruby>左<rt>ひだり</rt></ruby>と<ruby>右<rt>みぎ</rt></ruby>に<ruby>何を<rt>なにを</rt></ruby><ruby>置き<rt>おき</rt></ruby>ますか。",
     "You are setting a Japanese breakfast. From the guest’s view, what goes in front on the left and right?"
    ],
    [
     "<ruby>左<rt>ひだり</rt></ruby>に<ruby>ご飯<rt>ごはん</rt></ruby>、<ruby>右<rt>みぎ</rt></ruby>に<ruby>汁物<rt>しるもの</rt></ruby>",
     "Rice left, soup right"
    ],
    [
     "<ruby>左<rt>ひだり</rt></ruby>に<ruby>汁物<rt>しるもの</rt></ruby>、<ruby>右<rt>みぎ</rt></ruby>に<ruby>ご飯<rt>ごはん</rt></ruby>",
     "Soup left, rice right"
    ],
    [
     "<ruby>左<rt>ひだり</rt></ruby>に<ruby>主菜<rt>しゅさい</rt></ruby>、<ruby>右<rt>みぎ</rt></ruby>に<ruby>ご飯<rt>ごはん</rt></ruby>",
     "Main left, rice right"
    ],
    [
     "<ruby>奥<rt>おく</rt></ruby>は<ruby>左<rt>ひだり</rt></ruby>に<ruby>副菜<rt>ふくさい</rt></ruby>、<ruby>右<rt>みぎ</rt></ruby>に<ruby>主菜<rt>しゅさい</rt></ruby>です。<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>は<ruby>ご飯<rt>ごはん</rt></ruby>に<ruby>汁物<rt>しるもの</rt></ruby><ruby>一つ<rt>ひとつ</rt></ruby>とおかず<ruby>三つ<rt>みっつ</rt></ruby>を<ruby>合わせ<rt>あわせ</rt></ruby>ます。",
     "Side dishes go back left and the main back right. Serve rice with one soup and three dishes."
    ]
   ],
   [
    [
     "<ruby>地元<rt>じもと</rt></ruby>で<ruby>取れ<rt>とれ</rt></ruby>た<ruby>旬<rt>しゅん</rt></ruby>の<ruby>魚<rt>さかな</rt></ruby>を<ruby>地元<rt>じもと</rt></ruby>の<ruby>旅館<rt>りょかん</rt></ruby>で<ruby>使い<rt>つかい</rt></ruby>ます。<ruby>何と<rt>なんと</rt></ruby>いいますか。",
     "An inn serves local fish in peak season. What describes using local produce locally?"
    ],
    [
     "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>",
     "Local production and consumption"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby>",
     "Consecutive stays"
    ],
    [
     "<ruby>配膳<rt>はいぜん</rt></ruby>",
     "Serving"
    ],
    [
     "<ruby>旬<rt>しゅん</rt></ruby>は<ruby>食材<rt>しょくざい</rt></ruby>がおいしい<ruby>時期<rt>じき</rt></ruby>です。<ruby>季節<rt>きせつ</rt></ruby>と<ruby>地域<rt>ちいき</rt></ruby>の<ruby>特徴<rt>とくちょう</rt></ruby>を<ruby>生かし<rt>いかし</rt></ruby>ます。",
     "Shun is the best season for a food. Highlight the region and time of year."
    ]
   ],
   [
    [
     "<ruby>教科<rt>きょうか</rt></ruby><ruby>書<rt>しょ</rt></ruby>の<ruby>会席料理<rt>かいせきりょうり</rt></ruby>で、<ruby>前菜<rt>ぜんさい</rt></ruby>と<ruby>椀盛<rt>わんもり</rt></ruby>の<ruby>次<rt>つぎ</rt></ruby>はどれですか。",
     "In the textbook’s Japanese course, what follows the appetizer and soup?"
    ],
    [
     "<ruby>お造り<rt>おつくり</rt></ruby>",
     "Sashimi"
    ],
    [
     "デザート",
     "Dessert"
    ],
    [
     "<ruby>ご飯<rt>ごはん</rt></ruby>と<ruby>香の物<rt>こうのもの</rt></ruby>",
     "Rice and pickles"
    ],
    [
     "<ruby>お造り<rt>おつくり</rt></ruby>の<ruby>後<rt>あと</rt></ruby>に<ruby>焼き物<rt>やきもの</rt></ruby>、<ruby>煮物<rt>にもの</rt></ruby>、<ruby>揚げ物<rt>あげもの</rt></ruby>、<ruby>酢の物<rt>すのもの</rt></ruby>、<ruby>ご飯<rt>ごはん</rt></ruby>と<ruby>香の物<rt>こうのもの</rt></ruby>、デザートと<ruby>続き<rt>つづき</rt></ruby>ます。",
     "After sashimi come grilled, simmered, fried and vinegared foods, rice with pickles and dessert."
    ]
   ],
   [
    [
     "<ruby>洋食<rt>ようしょく</rt></ruby>のコースで<ruby>魚<rt>さかな</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>の<ruby>次<rt>つぎ</rt></ruby>はどれですか。",
     "What follows fish in the textbook’s Western course?"
    ],
    [
     "<ruby>肉<rt>にく</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>",
     "Meat"
    ],
    [
     "<ruby>前菜<rt>ぜんさい</rt></ruby>",
     "Appetizer"
    ],
    [
     "スープ",
     "Soup"
    ],
    [
     "<ruby>前菜<rt>ぜんさい</rt></ruby>、スープ、<ruby>魚<rt>さかな</rt></ruby>、<ruby>肉<rt>にく</rt></ruby>、デザート、コーヒーの<ruby>順<rt>じゅん</rt></ruby>です。",
     "The order is appetizer, soup, fish, meat, dessert and coffee."
    ]
   ],
   [
    [
     "<ruby>洋食<rt>ようしょく</rt></ruby>のナイフとフォークはどこから<ruby>使い<rt>つかい</rt></ruby>ますか。",
     "Which utensils are used first at a Western place setting?"
    ],
    [
     "<ruby>外側<rt>そとがわ</rt></ruby>から",
     "From the outside"
    ],
    [
     "<ruby>内側<rt>うちがわ</rt></ruby>から",
     "From the inside"
    ],
    [
     "<ruby>上<rt>うえ</rt></ruby>のデザート<ruby>用<rt>よう</rt></ruby>から",
     "Dessert utensils above first"
    ],
    [
     "<ruby>左<rt>ひだり</rt></ruby>にフォーク、<ruby>右<rt>みぎ</rt></ruby>にナイフとスプーン、<ruby>上<rt>うえ</rt></ruby>にデザート<ruby>用<rt>よう</rt></ruby>、<ruby>左上<rt>ひだりうえ</rt></ruby>にパン<ruby>皿<rt>さら</rt></ruby>を<ruby>置き<rt>おき</rt></ruby>ます。",
     "Forks left, knives and spoons right, dessert utensils above and bread plate upper left."
    ]
   ],
   [
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>から<ruby>見<rt>み</rt></ruby>て<ruby>和食<rt>わしょく</rt></ruby>の<ruby>主菜<rt>しゅさい</rt></ruby>を<ruby>置く<rt>おく</rt></ruby><ruby>場所<rt>ばしょ</rt></ruby>はどこですか。",
     "From the diner’s perspective where does the Japanese main dish go?"
    ],
    [
     "<ruby>右奥<rt>みぎおく</rt></ruby>",
     "Back right"
    ],
    [
     "<ruby>左手<rt>ひだりて</rt></ruby><ruby>前<rt>まえ</rt></ruby>",
     "Front left"
    ],
    [
     "<ruby>右手<rt>みぎて</rt></ruby><ruby>前<rt>まえ</rt></ruby>",
     "Front right"
    ],
    [
     "<ruby>手前<rt>てまえ</rt></ruby>は<ruby>ご飯<rt>ごはん</rt></ruby>と<ruby>汁物<rt>しるもの</rt></ruby>、<ruby>奥<rt>おく</rt></ruby>におかずを<ruby>置き<rt>おき</rt></ruby>ます。",
     "Rice and soup go in front with dishes behind."
    ]
   ],
   [
    [
     "<ruby>洋食<rt>ようしょく</rt></ruby>の<ruby>途中<rt>とちゅう</rt></ruby>で<ruby>少し<rt>すこし</rt></ruby><ruby>休み<rt>やすみ</rt></ruby>ます。ナイフとフォークは？",
     "You pause during a Western meal. Where do the knife and fork go?"
    ],
    [
     "<ruby>皿<rt>さら</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>でハの<ruby>字<rt>じ</rt></ruby>にする",
     "Angle them apart on the plate"
    ],
    [
     "<ruby>皿<rt>さら</rt></ruby>の<ruby>右下<rt>みぎした</rt></ruby>にそろえる",
     "Place together at lower right"
    ],
    [
     "<ruby>皿<rt>さら</rt></ruby>の<ruby>上側<rt>うえがわ</rt></ruby>に<ruby>置く<rt>おく</rt></ruby>",
     "Set above the plate"
    ],
    [
     "<ruby>食事中<rt>しょくじちゅう</rt></ruby>の<ruby>合図<rt>あいず</rt></ruby>です。",
     "The angled position signals you are still eating."
    ]
   ],
   [
    [
     "<ruby>洋食<rt>ようしょく</rt></ruby>を<ruby>食べ<rt>たべ</rt></ruby><ruby>終わっ<rt>おわっ</rt></ruby>た<ruby>合図<rt>あいず</rt></ruby>を<ruby>出し<rt>だし</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Signal you have finished a Western meal. Which option fits?"
    ],
    [
     "<ruby>皿<rt>さら</rt></ruby>の<ruby>右下<rt>みぎした</rt></ruby>にそろえる",
     "Place together at lower right"
    ],
    [
     "<ruby>皿<rt>さら</rt></ruby>の<ruby>上側<rt>うえがわ</rt></ruby>に<ruby>置く<rt>おく</rt></ruby>",
     "Set above the plate"
    ],
    [
     "<ruby>皿<rt>さら</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>でハの<ruby>字<rt>じ</rt></ruby>にする",
     "Angle them apart on the plate"
    ],
    [
     "<ruby>二本<rt>にほん</rt></ruby>を<ruby>平行<rt>へいこう</rt></ruby>に<ruby>置き<rt>おき</rt></ruby>ます。",
     "Keep both utensils parallel."
    ]
   ],
   [
    [
     "<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>にデザート<ruby>用<rt>よう</rt></ruby>のスプーンを<ruby>並べ<rt>ならべ</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Set the dessert spoon before the meal. Which option fits?"
    ],
    [
     "<ruby>皿<rt>さら</rt></ruby>の<ruby>上側<rt>うえがわ</rt></ruby>に<ruby>置く<rt>おく</rt></ruby>",
     "Set above the plate"
    ],
    [
     "<ruby>皿<rt>さら</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>でハの<ruby>字<rt>じ</rt></ruby>にする",
     "Angle them apart on the plate"
    ],
    [
     "<ruby>皿<rt>さら</rt></ruby>の<ruby>右下<rt>みぎした</rt></ruby>にそろえる",
     "Place together at lower right"
    ],
    [
     "デザート<ruby>用<rt>よう</rt></ruby>は<ruby>皿<rt>さら</rt></ruby>の<ruby>向こう側<rt>むこうがわ</rt></ruby>です。",
     "Dessert utensils go beyond the top edge."
    ]
   ],
   [
    [
     "<ruby>教科<rt>きょうか</rt></ruby><ruby>書<rt>しょ</rt></ruby>の<ruby>会席<rt>かいせき</rt></ruby>で、<ruby>前菜<rt>ぜんさい</rt></ruby>のすぐ<ruby>後<rt>あと</rt></ruby>に<ruby>出す<rt>だす</rt></ruby>のは？",
     "Which Japanese course follows the appetizer in the book?"
    ],
    [
     "<ruby>椀盛<rt>わんもり</rt></ruby>",
     "Soup course"
    ],
    [
     "<ruby>焼き物<rt>やきもの</rt></ruby>",
     "Grilled dish"
    ],
    [
     "<ruby>酢の物<rt>すのもの</rt></ruby>",
     "Vinegared dish"
    ],
    [
     "<ruby>お造り<rt>おつくり</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>汁物<rt>しるもの</rt></ruby>を<ruby>出し<rt>だし</rt></ruby>ます。",
     "Serve soup before sashimi."
    ]
   ],
   [
    [
     "<ruby>会席<rt>かいせき</rt></ruby>で<ruby>お造り<rt>おつくり</rt></ruby>の<ruby>次<rt>つぎ</rt></ruby>、<ruby>煮物<rt>にもの</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>は？",
     "Which course comes between sashimi and simmered food?"
    ],
    [
     "<ruby>焼き物<rt>やきもの</rt></ruby>",
     "Grilled dish"
    ],
    [
     "<ruby>酢の物<rt>すのもの</rt></ruby>",
     "Vinegared dish"
    ],
    [
     "<ruby>椀盛<rt>わんもり</rt></ruby>",
     "Soup course"
    ],
    [
     "<ruby>火<rt>ひ</rt></ruby>で<ruby>焼い<rt>やい</rt></ruby>た<ruby>料理<rt>りょうり</rt></ruby>です。",
     "The next dish is cooked by grilling."
    ]
   ],
   [
    [
     "<ruby>揚げ物<rt>あげもの</rt></ruby>が<ruby>終わり<rt>おわり</rt></ruby>、<ruby>ご飯<rt>ごはん</rt></ruby>と<ruby>香の物<rt>こうのもの</rt></ruby>はまだです。<ruby>次<rt>つぎ</rt></ruby>は？",
     "Fried food is finished. Rice and pickles are still to come. What comes next?"
    ],
    [
     "<ruby>酢の物<rt>すのもの</rt></ruby>",
     "Vinegared dish"
    ],
    [
     "<ruby>椀盛<rt>わんもり</rt></ruby>",
     "Soup course"
    ],
    [
     "<ruby>焼き物<rt>やきもの</rt></ruby>",
     "Grilled dish"
    ],
    [
     "<ruby>酸味<rt>さんみ</rt></ruby>のある<ruby>料理<rt>りょうり</rt></ruby>を<ruby>出し<rt>だし</rt></ruby>ます。",
     "Serve a dish with a tart flavor."
    ]
   ],
   [
    [
     "「<ruby>ご飯<rt>ごはん</rt></ruby>や<ruby>汁物<rt>しるもの</rt></ruby>などを<ruby>組み合わせる<rt>くみあわせる</rt></ruby><ruby>日本<rt>にほん</rt></ruby>の<ruby>料理<rt>りょうり</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Japanese cooking often combining rice and soup”?"
    ],
    [
     "<ruby>和食<rt>わしょく</rt></ruby>",
     "Japanese cuisine"
    ],
    [
     "<ruby>洋食<rt>ようしょく</rt></ruby>",
     "Western cuisine"
    ],
    [
     "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>",
     "Local production and consumption"
    ],
    [
     "<ruby>和食<rt>わしょく</rt></ruby>は「<ruby>ご飯<rt>ごはん</rt></ruby>や<ruby>汁物<rt>しるもの</rt></ruby>などを<ruby>組み合わせる<rt>くみあわせる</rt></ruby><ruby>日本<rt>にほん</rt></ruby>の<ruby>料理<rt>りょうり</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Japanese cuisine — Japanese cooking often combining rice and soup."
    ]
   ],
   [
    [
     "「ナイフやフォークを<ruby>使う<rt>つかう</rt></ruby>ことが<ruby>多い<rt>おおい</rt></ruby><ruby>西洋<rt>せいよう</rt></ruby>の<ruby>料理<rt>りょうり</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Western cooking commonly eaten with knives and forks”?"
    ],
    [
     "<ruby>洋食<rt>ようしょく</rt></ruby>",
     "Western cuisine"
    ],
    [
     "<ruby>旬<rt>しゅん</rt></ruby>",
     "Peak season"
    ],
    [
     "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>",
     "One soup and three dishes"
    ],
    [
     "<ruby>洋食<rt>ようしょく</rt></ruby>は「ナイフやフォークを<ruby>使う<rt>つかう</rt></ruby>ことが<ruby>多い<rt>おおい</rt></ruby><ruby>西洋<rt>せいよう</rt></ruby>の<ruby>料理<rt>りょうり</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Western cuisine — Western cooking commonly eaten with knives and forks."
    ]
   ],
   [
    [
     "「<ruby>食材<rt>しょくざい</rt></ruby>が<ruby>特に<rt>とくに</rt></ruby>おいしい<ruby>季節<rt>きせつ</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The season when an ingredient tastes its best”?"
    ],
    [
     "<ruby>旬<rt>しゅん</rt></ruby>",
     "Peak season"
    ],
    [
     "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>",
     "Local production and consumption"
    ],
    [
     "<ruby>前菜<rt>ぜんさい</rt></ruby>",
     "Appetizer"
    ],
    [
     "<ruby>旬<rt>しゅん</rt></ruby>は「<ruby>食材<rt>しょくざい</rt></ruby>が<ruby>特に<rt>とくに</rt></ruby>おいしい<ruby>季節<rt>きせつ</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Peak season — The season when an ingredient tastes its best."
    ]
   ],
   [
    [
     "「<ruby>近く<rt>ちかく</rt></ruby>で<ruby>取れ<rt>とれ</rt></ruby>た<ruby>農産<rt>のうさん</rt></ruby><ruby>物<rt>ぶつ</rt></ruby>などをその<ruby>土地<rt>とち</rt></ruby>で<ruby>使う<rt>つかう</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Using local produce where it was grown”?"
    ],
    [
     "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>",
     "Local production and consumption"
    ],
    [
     "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>",
     "One soup and three dishes"
    ],
    [
     "<ruby>主菜<rt>しゅさい</rt></ruby>",
     "Main dish"
    ],
    [
     "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>は「<ruby>近く<rt>ちかく</rt></ruby>で<ruby>取れ<rt>とれ</rt></ruby>た<ruby>農産<rt>のうさん</rt></ruby><ruby>物<rt>ぶつ</rt></ruby>などをその<ruby>土地<rt>とち</rt></ruby>で<ruby>使う<rt>つかう</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Local production and consumption — Using local produce where it was grown."
    ]
   ],
   [
    [
     "「<ruby>ご飯<rt>ごはん</rt></ruby>に<ruby>汁物<rt>しるもの</rt></ruby><ruby>一つ<rt>ひとつ</rt></ruby>とおかず<ruby>三つ<rt>みっつ</rt></ruby>を<ruby>合わせる<rt>あわせる</rt></ruby><ruby>形<rt>かたち</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A meal with rice, one soup and three dishes”?"
    ],
    [
     "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>",
     "One soup and three dishes"
    ],
    [
     "<ruby>前菜<rt>ぜんさい</rt></ruby>",
     "Appetizer"
    ],
    [
     "<ruby>副菜<rt>ふくさい</rt></ruby>",
     "Side dish"
    ],
    [
     "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>は「<ruby>ご飯<rt>ごはん</rt></ruby>に<ruby>汁物<rt>しるもの</rt></ruby><ruby>一つ<rt>ひとつ</rt></ruby>とおかず<ruby>三つ<rt>みっつ</rt></ruby>を<ruby>合わせる<rt>あわせる</rt></ruby><ruby>形<rt>かたち</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "One soup and three dishes — A meal with rice, one soup and three dishes."
    ]
   ],
   [
    [
     "「コースの<ruby>初め<rt>はじめ</rt></ruby>に<ruby>出す<rt>だす</rt></ruby><ruby>軽い<rt>かるい</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A light dish served at the start of a course”?"
    ],
    [
     "<ruby>前菜<rt>ぜんさい</rt></ruby>",
     "Appetizer"
    ],
    [
     "<ruby>主菜<rt>しゅさい</rt></ruby>",
     "Main dish"
    ],
    [
     "<ruby>会席料理<rt>かいせきりょうり</rt></ruby>",
     "Japanese course meal"
    ],
    [
     "<ruby>前菜<rt>ぜんさい</rt></ruby>は「コースの<ruby>初め<rt>はじめ</rt></ruby>に<ruby>出す<rt>だす</rt></ruby><ruby>軽い<rt>かるい</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Appetizer — A light dish served at the start of a course."
    ]
   ],
   [
    [
     "「<ruby>和食<rt>わしょく</rt></ruby>で<ruby>右奥<rt>みぎおく</rt></ruby>に<ruby>置く<rt>おく</rt></ruby><ruby>中心<rt>ちゅうしん</rt></ruby>のおかず」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The main Japanese dish placed at the back right”?"
    ],
    [
     "<ruby>主菜<rt>しゅさい</rt></ruby>",
     "Main dish"
    ],
    [
     "<ruby>副菜<rt>ふくさい</rt></ruby>",
     "Side dish"
    ],
    [
     "シルバー",
     "Cutlery"
    ],
    [
     "<ruby>主菜<rt>しゅさい</rt></ruby>は「<ruby>和食<rt>わしょく</rt></ruby>で<ruby>右奥<rt>みぎおく</rt></ruby>に<ruby>置く<rt>おく</rt></ruby><ruby>中心<rt>ちゅうしん</rt></ruby>のおかず」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Main dish — The main Japanese dish placed at the back right."
    ]
   ],
   [
    [
     "「<ruby>主菜<rt>しゅさい</rt></ruby>を<ruby>助ける<rt>たすける</rt></ruby><ruby>野菜<rt>やさい</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>など」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Vegetables or other dishes accompanying the main”?"
    ],
    [
     "<ruby>副菜<rt>ふくさい</rt></ruby>",
     "Side dish"
    ],
    [
     "<ruby>会席料理<rt>かいせきりょうり</rt></ruby>",
     "Japanese course meal"
    ],
    [
     "<ruby>お造り<rt>おつくり</rt></ruby>",
     "Sashimi"
    ],
    [
     "<ruby>副菜<rt>ふくさい</rt></ruby>は「<ruby>主菜<rt>しゅさい</rt></ruby>を<ruby>助ける<rt>たすける</rt></ruby><ruby>野菜<rt>やさい</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>など」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Side dish — Vegetables or other dishes accompanying the main."
    ]
   ],
   [
    [
     "「<ruby>旅館<rt>りょかん</rt></ruby>などで<ruby>一品<rt>いっぴん</rt></ruby>ずつ<ruby>順番<rt>じゅんばん</rt></ruby>に<ruby>出す<rt>だす</rt></ruby><ruby>日本<rt>にほん</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A Japanese multi-course meal often served at an inn”?"
    ],
    [
     "<ruby>会席料理<rt>かいせきりょうり</rt></ruby>",
     "Japanese course meal"
    ],
    [
     "シルバー",
     "Cutlery"
    ],
    [
     "<ruby>煮物<rt>にもの</rt></ruby>",
     "Simmered dish"
    ],
    [
     "<ruby>会席料理<rt>かいせきりょうり</rt></ruby>は「<ruby>旅館<rt>りょかん</rt></ruby>などで<ruby>一品<rt>いっぴん</rt></ruby>ずつ<ruby>順番<rt>じゅんばん</rt></ruby>に<ruby>出す<rt>だす</rt></ruby><ruby>日本<rt>にほん</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Japanese course meal — A Japanese multi-course meal often served at an inn."
    ]
   ],
   [
    [
     "「ナイフやフォークなどをまとめた<ruby>呼び<rt>よび</rt></ruby><ruby>方<rt>かた</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A collective term for knives and forks”?"
    ],
    [
     "シルバー",
     "Cutlery"
    ],
    [
     "<ruby>お造り<rt>おつくり</rt></ruby>",
     "Sashimi"
    ],
    [
     "<ruby>香の物<rt>こうのもの</rt></ruby>",
     "Pickles"
    ],
    [
     "シルバーは「ナイフやフォークなどをまとめた<ruby>呼び<rt>よび</rt></ruby><ruby>方<rt>かた</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Cutlery — A collective term for knives and forks."
    ]
   ],
   [
    [
     "「<ruby>新鮮<rt>しんせん</rt></ruby>な<ruby>魚<rt>さかな</rt></ruby>を<ruby>生の<rt>なまの</rt></ruby>まま<ruby>切っ<rt>きっ</rt></ruby>て<ruby>盛り付け<rt>もりつけ</rt></ruby>た<ruby>料理<rt>りょうり</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Fresh raw fish sliced and presented on a plate”?"
    ],
    [
     "<ruby>お造り<rt>おつくり</rt></ruby>",
     "Sashimi"
    ],
    [
     "<ruby>煮物<rt>にもの</rt></ruby>",
     "Simmered dish"
    ],
    [
     "<ruby>和食<rt>わしょく</rt></ruby>",
     "Japanese cuisine"
    ],
    [
     "<ruby>お造り<rt>おつくり</rt></ruby>は「<ruby>新鮮<rt>しんせん</rt></ruby>な<ruby>魚<rt>さかな</rt></ruby>を<ruby>生の<rt>なまの</rt></ruby>まま<ruby>切っ<rt>きっ</rt></ruby>て<ruby>盛り付け<rt>もりつけ</rt></ruby>た<ruby>料理<rt>りょうり</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Sashimi — Fresh raw fish sliced and presented on a plate."
    ]
   ],
   [
    [
     "「<ruby>食材<rt>しょくざい</rt></ruby>をだしなどで<ruby>煮<rt>に</rt></ruby>て<ruby>味<rt>あじ</rt></ruby>を<ruby>付け<rt>つけ</rt></ruby>た<ruby>料理<rt>りょうり</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A dish simmered in seasoned stock”?"
    ],
    [
     "<ruby>煮物<rt>にもの</rt></ruby>",
     "Simmered dish"
    ],
    [
     "<ruby>香の物<rt>こうのもの</rt></ruby>",
     "Pickles"
    ],
    [
     "<ruby>洋食<rt>ようしょく</rt></ruby>",
     "Western cuisine"
    ],
    [
     "<ruby>煮物<rt>にもの</rt></ruby>は「<ruby>食材<rt>しょくざい</rt></ruby>をだしなどで<ruby>煮<rt>に</rt></ruby>て<ruby>味<rt>あじ</rt></ruby>を<ruby>付け<rt>つけ</rt></ruby>た<ruby>料理<rt>りょうり</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Simmered dish — A dish simmered in seasoned stock."
    ]
   ],
   [
    [
     "「<ruby>会席<rt>かいせき</rt></ruby>で<ruby>ご飯<rt>ごはん</rt></ruby>と<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>出す<rt>だす</rt></ruby><ruby>漬物<rt>つけもの</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Pickled vegetables served with rice in a Japanese course meal”?"
    ],
    [
     "<ruby>香の物<rt>こうのもの</rt></ruby>",
     "Pickles"
    ],
    [
     "<ruby>和食<rt>わしょく</rt></ruby>",
     "Japanese cuisine"
    ],
    [
     "<ruby>旬<rt>しゅん</rt></ruby>",
     "Peak season"
    ],
    [
     "<ruby>香の物<rt>こうのもの</rt></ruby>は「<ruby>会席<rt>かいせき</rt></ruby>で<ruby>ご飯<rt>ごはん</rt></ruby>と<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>出す<rt>だす</rt></ruby><ruby>漬物<rt>つけもの</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Pickles — Pickled vegetables served with rice in a Japanese course meal."
    ]
   ]
  ],
  "base": 6,
  "terms": 12
 },
 {
  "title": [
   "アレルギーと<ruby>衛生<rt>えいせい</rt></ruby>",
   "Food safety & terminology"
  ],
  "p": "62–66",
  "v": [
   [
    "<ruby>食物<rt>しょくもつ</rt></ruby>アレルギー",
    "Food allergy"
   ],
   [
    "<ruby>原材料<rt>げんざいりょう</rt></ruby>",
    "Ingredients"
   ],
   [
    "<ruby>調理場<rt>ちょうりば</rt></ruby>",
    "Kitchen"
   ],
   [
    "<ruby>消毒<rt>しょうどく</rt></ruby>",
    "Disinfection"
   ],
   [
    "<ruby>補充<rt>ほじゅう</rt></ruby>",
    "Restocking"
   ],
   [
    "<ruby>廃棄物<rt>はいきぶつ</rt></ruby>",
    "Waste"
   ],
   [
    "カスターセット",
    "Condiment set"
   ],
   [
    "アラカルト",
    "À la carte"
   ],
   [
    "ビュッフェ",
    "Buffet"
   ],
   [
    "ソムリエ",
    "Wine specialist"
   ],
   [
    "ハラール",
    "Halal"
   ],
   [
    "ベジタリアン",
    "Vegetarian"
   ],
   [
    "テイクアウト",
    "Takeout"
   ]
  ],
  "q": [
   [
    [
     "「<ruby>卵<rt>たまご</rt></ruby>アレルギーがあります。このソースは<ruby>大丈夫<rt>だいじょうぶ</rt></ruby>ですか」と<ruby>聞か<rt>きか</rt></ruby>れました。<ruby>材料<rt>ざいりょう</rt></ruby>が<ruby>分かり<rt>わかり</rt></ruby>ません。どうしますか。",
     "A guest with an egg allergy asks if a sauce is safe. You do not know its ingredients. What do you do?"
    ],
    [
     "<ruby>提供<rt>ていきょう</rt></ruby>を<ruby>止め<rt>とめ</rt></ruby>て<ruby>調理場<rt>ちょうりば</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>する",
     "Hold service and check with the kitchen"
    ],
    [
     "<ruby>少し<rt>すこし</rt></ruby>だけ<ruby>食べ<rt>たべ</rt></ruby>てもらう",
     "Offer a small taste"
    ],
    [
     "<ruby>見<rt>み</rt></ruby>た<ruby>目<rt>め</rt></ruby>で<ruby>判断<rt>はんだん</rt></ruby>する",
     "Judge by appearance"
    ],
    [
     "<ruby>卵<rt>たまご</rt></ruby>や<ruby>乳<rt>ちち</rt></ruby>、<ruby>小麦<rt>こむぎ</rt></ruby>などで<ruby>呼吸<rt>こきゅう</rt></ruby>が<ruby>苦しく<rt>くるしく</rt></ruby>なることもあります。<ruby>混入<rt>こんにゅう</rt></ruby>の<ruby>可能<rt>かのう</rt></ruby><ruby>性<rt>せい</rt></ruby>も<ruby>確認<rt>かくにん</rt></ruby>し、<ruby>安全<rt>あんぜん</rt></ruby>と<ruby>言い切れ<rt>いいきれ</rt></ruby>ない<ruby>時<rt>とき</rt></ruby>は<ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "Egg, milk or wheat can cause severe reactions. Check cross-contact and explain any uncertainty."
    ]
   ],
   [
    [
     "<ruby>開店<rt>かいてん</rt></ruby><ruby>前<rt>まえ</rt></ruby>にする<ruby>仕事<rt>しごと</rt></ruby>はどれですか。",
     "What should happen before opening?"
    ],
    [
     "<ruby>食器<rt>しょっき</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>し、<ruby>予約<rt>よやく</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>を<ruby>調理場<rt>ちょうりば</rt></ruby>と<ruby>共有<rt>きょうゆう</rt></ruby>する",
     "Check dishes and share booking needs with the kitchen"
    ],
    [
     "<ruby>汚れ<rt>よごれ</rt></ruby>た<ruby>皿<rt>さら</rt></ruby>を<ruby>並べる<rt>ならべる</rt></ruby>",
     "Set dirty plates"
    ],
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby>を<ruby>先に<rt>さきに</rt></ruby><ruby>決める<rt>きめる</rt></ruby>",
     "Choose orders for guests"
    ],
    [
     "テーブルやいすを<ruby>消毒<rt>しょうどく</rt></ruby>し、ナプキン、シルバー、<ruby>調味<rt>ちょうみ</rt></ruby><ruby>料<rt>りょう</rt></ruby>も<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Disinfect tables and chairs and check napkins, cutlery and condiments."
    ]
   ],
   [
    [
     "<ruby>閉店後<rt>へいてんご</rt></ruby>の<ruby>作業<rt>さぎょう</rt></ruby>はどれですか。",
     "Which is a closing duty?"
    ],
    [
     "<ruby>清掃<rt>せいそう</rt></ruby>、<ruby>補充<rt>ほじゅう</rt></ruby>、<ruby>廃棄物<rt>はいきぶつ</rt></ruby>の<ruby>処理<rt>しょり</rt></ruby>",
     "Cleaning, restocking and waste disposal"
    ],
    [
     "ごみを<ruby>残す<rt>のこす</rt></ruby>",
     "Leave waste overnight"
    ],
    [
     "<ruby>使っ<rt>つかっ</rt></ruby>た<ruby>食器<rt>しょっき</rt></ruby>を<ruby>戻す<rt>もどす</rt></ruby>だけ",
     "Put used dishes straight back"
    ],
    [
     "<ruby>入り口<rt>いりぐち</rt></ruby>も<ruby>掃除<rt>そうじ</rt></ruby>し、カスターセットを<ruby>洗っ<rt>あらっ</rt></ruby>て<ruby>補充<rt>ほじゅう</rt></ruby>し、<ruby>翌日<rt>よくじつ</rt></ruby>に<ruby>備え<rt>そなえ</rt></ruby>ます。",
     "Clean the entrance, wash and refill condiments and prepare for tomorrow."
    ]
   ],
   [
    [
     "<ruby>好き<rt>すき</rt></ruby>な<ruby>料理<rt>りょうり</rt></ruby>を<ruby>一品<rt>いっぴん</rt></ruby>ずつ<ruby>注文<rt>ちゅうもん</rt></ruby>する<ruby>方法<rt>ほうほう</rt></ruby>はどれですか。",
     "How do guests order individual dishes separately?"
    ],
    [
     "アラカルト",
     "À la carte"
    ],
    [
     "ビュッフェ",
     "Buffet"
    ],
    [
     "<ruby>決まっ<rt>きまっ</rt></ruby>たコース",
     "Fixed course"
    ],
    [
     "ビュッフェは<ruby>並ん<rt>ならん</rt></ruby>だ<ruby>料理<rt>りょうり</rt></ruby>を<ruby>自分<rt>じぶん</rt></ruby>で<ruby>取り<rt>とり</rt></ruby>ます。テイクアウトは<ruby>持ち帰り<rt>もちかえり</rt></ruby>です。",
     "At a buffet guests help themselves. Takeout is food to go."
    ]
   ],
   [
    [
     "ハラールの<ruby>食事<rt>しょくじ</rt></ruby>を<ruby>希望<rt>きぼう</rt></ruby>しています。<ruby>何を<rt>なにを</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>しますか。",
     "A guest requests halal food. What should you check?"
    ],
    [
     "<ruby>豚肉<rt>ぶたにく</rt></ruby>や<ruby>酒<rt>さけ</rt></ruby>の<ruby>使用<rt>しよう</rt></ruby>と<ruby>調理<rt>ちょうり</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>",
     "Pork, alcohol and preparation methods"
    ],
    [
     "<ruby>肉<rt>にく</rt></ruby>の<ruby>色<rt>いろ</rt></ruby>だけ",
     "Only meat color"
    ],
    [
     "<ruby>値段<rt>ねだん</rt></ruby>だけ",
     "Only price"
    ],
    [
     "<ruby>宗教<rt>しゅうきょう</rt></ruby>や<ruby>食習慣<rt>しょくしゅうかん</rt></ruby>に<ruby>合わせ<rt>あわせ</rt></ruby>て<ruby>本人<rt>ほんにん</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>します。ベジタリアンでも<ruby>卵<rt>たまご</rt></ruby>や<ruby>乳<rt>ちち</rt></ruby>を<ruby>食べる<rt>たべる</rt></ruby>かは<ruby>人<rt>ひと</rt></ruby>によります。",
     "Ask about individual religious and dietary needs. Vegetarian guests differ on eggs and dairy."
    ]
   ],
   [
    [
     "<ruby>食物<rt>しょくもつ</rt></ruby>アレルギーで<ruby>呼吸<rt>こきゅう</rt></ruby>が<ruby>苦しく<rt>くるしく</rt></ruby>なる<ruby>重い<rt>おもい</rt></ruby><ruby>反応<rt>はんのう</rt></ruby>を<ruby>何と<rt>なんと</rt></ruby>いいますか。",
     "What severe allergic reaction can involve breathing difficulty?"
    ],
    [
     "アナフィラキシー",
     "Anaphylaxis"
    ],
    [
     "<ruby>食べ<rt>たべ</rt></ruby><ruby>過ぎ<rt>すぎ</rt></ruby>",
     "Overeating"
    ],
    [
     "<ruby>時差<rt>じさ</rt></ruby>ぼけ",
     "Jet lag"
    ],
    [
     "<ruby>命<rt>いのち</rt></ruby>に<ruby>関わる<rt>かかわる</rt></ruby>ことがあります。<ruby>緊急時<rt>きんきゅうじ</rt></ruby>はすぐ119<ruby>番<rt>ばん</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>し、<ruby>施設<rt>しせつ</rt></ruby>の<ruby>手順<rt>てじゅん</rt></ruby>に<ruby>従い<rt>したがい</rt></ruby>ます。",
     "It can be life-threatening. In emergencies call 119 immediately and follow facility procedures."
    ]
   ],
   [
    [
     "トイレから<ruby>戻り<rt>もどり</rt></ruby>、これから<ruby>食品<rt>しょくひん</rt></ruby>を<ruby>扱い<rt>あつかい</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You return from the restroom before handling food. Which option fits?"
    ],
    [
     "<ruby>手洗い<rt>てあらい</rt></ruby>",
     "Handwashing"
    ],
    [
     "<ruby>食品<rt>しょくひん</rt></ruby>を<ruby>分け<rt>わけ</rt></ruby>て<ruby>保存<rt>ほぞん</rt></ruby>",
     "Separate food storage"
    ],
    [
     "<ruby>温度<rt>おんど</rt></ruby>の<ruby>確認<rt>かくにん</rt></ruby>",
     "Check temperature"
    ],
    [
     "<ruby>石けん<rt>せっけん</rt></ruby>で<ruby>洗い<rt>あらい</rt></ruby>、<ruby>施設<rt>しせつ</rt></ruby>の<ruby>手順<rt>てじゅん</rt></ruby>で<ruby>消毒<rt>しょうどく</rt></ruby>します。",
     "Use soap and follow workplace sanitizing procedures."
    ]
   ],
   [
    [
     "<ruby>生肉<rt>なまにく</rt></ruby>とそのまま<ruby>食べる<rt>たべる</rt></ruby>サラダが<ruby>同じ<rt>おなじ</rt></ruby><ruby>容器<rt>ようき</rt></ruby>にあります。<ruby>防止<rt>ぼうし</rt></ruby><ruby>策<rt>さく</rt></ruby>は？",
     "Raw meat and ready-to-eat salad share a container. How should this be prevented?"
    ],
    [
     "<ruby>食品<rt>しょくひん</rt></ruby>を<ruby>分け<rt>わけ</rt></ruby>て<ruby>保存<rt>ほぞん</rt></ruby>",
     "Separate food storage"
    ],
    [
     "<ruby>温度<rt>おんど</rt></ruby>の<ruby>確認<rt>かくにん</rt></ruby>",
     "Check temperature"
    ],
    [
     "<ruby>手洗い<rt>てあらい</rt></ruby>",
     "Handwashing"
    ],
    [
     "<ruby>生の<rt>なまの</rt></ruby><ruby>肉<rt>にく</rt></ruby>や<ruby>魚<rt>さかな</rt></ruby>から<ruby>他<rt>ほか</rt></ruby>の<ruby>食品<rt>しょくひん</rt></ruby>に<ruby>菌<rt>きん</rt></ruby>を<ruby>移さ<rt>うつさ</rt></ruby>ないためです。",
     "Prevent bacteria spreading from raw meat or fish."
    ]
   ],
   [
    [
     "<ruby>冷蔵<rt>れいぞう</rt></ruby><ruby>庫<rt>こ</rt></ruby>が<ruby>十分<rt>じゅうぶん</rt></ruby>に<ruby>冷え<rt>ひえ</rt></ruby>ているか<ruby>分かり<rt>わかり</rt></ruby>ません。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You are unsure the refrigerator is cold enough. Which option fits?"
    ],
    [
     "<ruby>温度<rt>おんど</rt></ruby>の<ruby>確認<rt>かくにん</rt></ruby>",
     "Check temperature"
    ],
    [
     "<ruby>手洗い<rt>てあらい</rt></ruby>",
     "Handwashing"
    ],
    [
     "<ruby>食品<rt>しょくひん</rt></ruby>を<ruby>分け<rt>わけ</rt></ruby>て<ruby>保存<rt>ほぞん</rt></ruby>",
     "Separate food storage"
    ],
    [
     "<ruby>食品<rt>しょくひん</rt></ruby>に<ruby>合っ<rt>あっ</rt></ruby>た<ruby>保管<rt>ほかん</rt></ruby><ruby>環境<rt>かんきょう</rt></ruby>を<ruby>守り<rt>まもり</rt></ruby>ます。",
     "Maintain suitable storage conditions for the food."
    ]
   ],
   [
    [
     "「このパンにナッツが<ruby>入っ<rt>はいっ</rt></ruby>ていますか」と<ruby>聞か<rt>きか</rt></ruby>れ、<ruby>表示<rt>ひょうじ</rt></ruby>がありません。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A guest asks about nuts in unlabeled bread. Which option fits?"
    ],
    [
     "<ruby>調理場<rt>ちょうりば</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>する",
     "Ask the kitchen"
    ],
    [
     "<ruby>調味<rt>ちょうみ</rt></ruby><ruby>料<rt>りょう</rt></ruby>を<ruby>補充<rt>ほじゅう</rt></ruby>する",
     "Refill condiments"
    ],
    [
     "<ruby>廃棄物<rt>はいきぶつ</rt></ruby>を<ruby>処理<rt>しょり</rt></ruby>する",
     "Dispose of waste"
    ],
    [
     "<ruby>原材料<rt>げんざいりょう</rt></ruby>と<ruby>混入<rt>こんにゅう</rt></ruby>の<ruby>可能<rt>かのう</rt></ruby><ruby>性<rt>せい</rt></ruby>を<ruby>調べ<rt>しらべ</rt></ruby>ます。",
     "Check the ingredients and possible cross-contact."
    ]
   ],
   [
    [
     "<ruby>開店<rt>かいてん</rt></ruby><ruby>前<rt>まえ</rt></ruby>にカスターセットの<ruby>塩<rt>しお</rt></ruby>が<ruby>空だ<rt>からだ</rt></ruby>と<ruby>分かり<rt>わかり</rt></ruby>ました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "The salt shaker is empty before opening. Which option fits?"
    ],
    [
     "<ruby>調味<rt>ちょうみ</rt></ruby><ruby>料<rt>りょう</rt></ruby>を<ruby>補充<rt>ほじゅう</rt></ruby>する",
     "Refill condiments"
    ],
    [
     "<ruby>廃棄物<rt>はいきぶつ</rt></ruby>を<ruby>処理<rt>しょり</rt></ruby>する",
     "Dispose of waste"
    ],
    [
     "<ruby>調理場<rt>ちょうりば</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>する",
     "Ask the kitchen"
    ],
    [
     "<ruby>清潔<rt>せいけつ</rt></ruby>な<ruby>容器<rt>ようき</rt></ruby>に<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>量<rt>りょう</rt></ruby>を<ruby>入れ<rt>いれ</rt></ruby>ます。",
     "Use a clean container and replenish the supply."
    ]
   ],
   [
    [
     "<ruby>閉店後<rt>へいてんご</rt></ruby>、<ruby>生ごみ<rt>なまごみ</rt></ruby>が<ruby>残っ<rt>のこっ</rt></ruby>ています。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "There are food scraps after closing. Which option fits?"
    ],
    [
     "<ruby>廃棄物<rt>はいきぶつ</rt></ruby>を<ruby>処理<rt>しょり</rt></ruby>する",
     "Dispose of waste"
    ],
    [
     "<ruby>調理場<rt>ちょうりば</rt></ruby>に<ruby>確認<rt>かくにん</rt></ruby>する",
     "Ask the kitchen"
    ],
    [
     "<ruby>調味<rt>ちょうみ</rt></ruby><ruby>料<rt>りょう</rt></ruby>を<ruby>補充<rt>ほじゅう</rt></ruby>する",
     "Refill condiments"
    ],
    [
     "<ruby>決め<rt>きめ</rt></ruby>られた<ruby>方法<rt>ほうほう</rt></ruby>で<ruby>片付け<rt>かたづけ</rt></ruby>ます。",
     "Use the designated disposal procedure."
    ]
   ],
   [
    [
     "<ruby>電話<rt>でんわ</rt></ruby>で<ruby>夕食<rt>ゆうしょく</rt></ruby><ruby>付き<rt>つき</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>を<ruby>初めて<rt>はじめて</rt></ruby><ruby>受け<rt>うけ</rt></ruby>ます。アレルギーを<ruby>聞く<rt>きく</rt></ruby><ruby>最初<rt>さいしょ</rt></ruby>の<ruby>機会<rt>きかい</rt></ruby>は？",
     "You take the first phone booking with dinner. When can you first ask about allergies?"
    ],
    [
     "<ruby>予約時<rt>よやくじ</rt></ruby>の<ruby>確認<rt>かくにん</rt></ruby>",
     "Checking when booking"
    ],
    [
     "<ruby>来店時<rt>らいてんじ</rt></ruby>の<ruby>再<rt>さい</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>",
     "Confirming on arrival"
    ],
    [
     "<ruby>調理場<rt>ちょうりば</rt></ruby>との<ruby>共有<rt>きょうゆう</rt></ruby>",
     "Informing kitchen staff"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>を<ruby>受ける<rt>うける</rt></ruby><ruby>時<rt>とき</rt></ruby>に<ruby>聞い<rt>きい</rt></ruby>て<ruby>準備<rt>じゅんび</rt></ruby>します。",
     "Ask when taking the booking so the team can prepare."
    ]
   ],
   [
    [
     "<ruby>今日<rt>きょう</rt></ruby>レストランに<ruby>到着<rt>とうちゃく</rt></ruby>した<ruby>方<rt>ほう</rt></ruby>に、<ruby>予約<rt>よやく</rt></ruby>メモの「<ruby>大豆<rt>だいず</rt></ruby>アレルギー」で<ruby>間違い<rt>まちがい</rt></ruby>ないか<ruby>聞き<rt>きき</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "At the restaurant entrance you ask a guest to confirm a soy allergy in their booking notes. Which option fits?"
    ],
    [
     "<ruby>来店時<rt>らいてんじ</rt></ruby>の<ruby>再<rt>さい</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>",
     "Confirming on arrival"
    ],
    [
     "<ruby>調理場<rt>ちょうりば</rt></ruby>との<ruby>共有<rt>きょうゆう</rt></ruby>",
     "Informing kitchen staff"
    ],
    [
     "<ruby>予約時<rt>よやくじ</rt></ruby>の<ruby>確認<rt>かくにん</rt></ruby>",
     "Checking when booking"
    ],
    [
     "<ruby>料理<rt>りょうり</rt></ruby>を<ruby>出す<rt>だす</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>最新<rt>さいしん</rt></ruby>の<ruby>情報<rt>じょうほう</rt></ruby>を<ruby>確かめ<rt>たしかめ</rt></ruby>ます。",
     "Verify current information before serving."
    ]
   ],
   [
    [
     "「<ruby>魚介<rt>ぎょかい</rt></ruby><ruby>類<rt>るい</rt></ruby>が<ruby>食べ<rt>たべ</rt></ruby>られない」と<ruby>確認<rt>かくにん</rt></ruby>しました。<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作る<rt>つくる</rt></ruby><ruby>人<rt>ひと</rt></ruby>への<ruby>対応<rt>たいおう</rt></ruby>は？",
     "A seafood allergy is confirmed. What should happen with the cooks?"
    ],
    [
     "<ruby>調理場<rt>ちょうりば</rt></ruby>との<ruby>共有<rt>きょうゆう</rt></ruby>",
     "Informing kitchen staff"
    ],
    [
     "<ruby>予約時<rt>よやくじ</rt></ruby>の<ruby>確認<rt>かくにん</rt></ruby>",
     "Checking when booking"
    ],
    [
     "<ruby>来店時<rt>らいてんじ</rt></ruby>の<ruby>再<rt>さい</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>",
     "Confirming on arrival"
    ],
    [
     "<ruby>原因<rt>げんいん</rt></ruby>となる<ruby>食品<rt>しょくひん</rt></ruby>を<ruby>正確<rt>せいかく</rt></ruby>に<ruby>伝え<rt>つたえ</rt></ruby>、<ruby>接客<rt>せっきゃく</rt></ruby><ruby>担当<rt>たんとう</rt></ruby>にも<ruby>共有<rt>きょうゆう</rt></ruby>します。",
     "Tell kitchen and service staff exactly which foods are involved."
    ]
   ],
   [
    [
     "「<ruby>特定<rt>とくてい</rt></ruby>の<ruby>食品<rt>しょくひん</rt></ruby>を<ruby>食べ<rt>たべ</rt></ruby>て<ruby>体<rt>からだ</rt></ruby>に<ruby>症状<rt>しょうじょう</rt></ruby>が<ruby>出る<rt>でる</rt></ruby><ruby>免疫<rt>めんえき</rt></ruby>の<ruby>反応<rt>はんのう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “An immune reaction triggered by a particular food”?"
    ],
    [
     "<ruby>食物<rt>しょくもつ</rt></ruby>アレルギー",
     "Food allergy"
    ],
    [
     "<ruby>原材料<rt>げんざいりょう</rt></ruby>",
     "Ingredients"
    ],
    [
     "<ruby>消毒<rt>しょうどく</rt></ruby>",
     "Disinfection"
    ],
    [
     "<ruby>食物<rt>しょくもつ</rt></ruby>アレルギーは「<ruby>特定<rt>とくてい</rt></ruby>の<ruby>食品<rt>しょくひん</rt></ruby>を<ruby>食べ<rt>たべ</rt></ruby>て<ruby>体<rt>からだ</rt></ruby>に<ruby>症状<rt>しょうじょう</rt></ruby>が<ruby>出る<rt>でる</rt></ruby><ruby>免疫<rt>めんえき</rt></ruby>の<ruby>反応<rt>はんのう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Food allergy — An immune reaction triggered by a particular food."
    ]
   ],
   [
    [
     "「<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作る<rt>つくる</rt></ruby>ために<ruby>使っ<rt>つかっ</rt></ruby>た<ruby>食品<rt>しょくひん</rt></ruby>や<ruby>調味<rt>ちょうみ</rt></ruby><ruby>料<rt>りょう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Foods and seasonings used to make a dish”?"
    ],
    [
     "<ruby>原材料<rt>げんざいりょう</rt></ruby>",
     "Ingredients"
    ],
    [
     "<ruby>調理場<rt>ちょうりば</rt></ruby>",
     "Kitchen"
    ],
    [
     "<ruby>補充<rt>ほじゅう</rt></ruby>",
     "Restocking"
    ],
    [
     "<ruby>原材料<rt>げんざいりょう</rt></ruby>は「<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作る<rt>つくる</rt></ruby>ために<ruby>使っ<rt>つかっ</rt></ruby>た<ruby>食品<rt>しょくひん</rt></ruby>や<ruby>調味<rt>ちょうみ</rt></ruby><ruby>料<rt>りょう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Ingredients — Foods and seasonings used to make a dish."
    ]
   ],
   [
    [
     "「<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作る<rt>つくる</rt></ruby><ruby>場所<rt>ばしょ</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “The area where meals are prepared”?"
    ],
    [
     "<ruby>調理場<rt>ちょうりば</rt></ruby>",
     "Kitchen"
    ],
    [
     "<ruby>消毒<rt>しょうどく</rt></ruby>",
     "Disinfection"
    ],
    [
     "<ruby>廃棄物<rt>はいきぶつ</rt></ruby>",
     "Waste"
    ],
    [
     "<ruby>調理場<rt>ちょうりば</rt></ruby>は「<ruby>料理<rt>りょうり</rt></ruby>を<ruby>作る<rt>つくる</rt></ruby><ruby>場所<rt>ばしょ</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Kitchen — The area where meals are prepared."
    ]
   ],
   [
    [
     "「<ruby>薬剤<rt>やくざい</rt></ruby>などで<ruby>有害<rt>ゆうがい</rt></ruby>な<ruby>菌<rt>きん</rt></ruby>を<ruby>減らす<rt>へらす</rt></ruby><ruby>作業<rt>さぎょう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Reducing harmful germs with a suitable treatment”?"
    ],
    [
     "<ruby>消毒<rt>しょうどく</rt></ruby>",
     "Disinfection"
    ],
    [
     "<ruby>補充<rt>ほじゅう</rt></ruby>",
     "Restocking"
    ],
    [
     "カスターセット",
     "Condiment set"
    ],
    [
     "<ruby>消毒<rt>しょうどく</rt></ruby>は「<ruby>薬剤<rt>やくざい</rt></ruby>などで<ruby>有害<rt>ゆうがい</rt></ruby>な<ruby>菌<rt>きん</rt></ruby>を<ruby>減らす<rt>へらす</rt></ruby><ruby>作業<rt>さぎょう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Disinfection — Reducing harmful germs with a suitable treatment."
    ]
   ],
   [
    [
     "「<ruby>少なく<rt>すくなく</rt></ruby>なった<ruby>物<rt>もの</rt></ruby>を<ruby>足し<rt>たし</rt></ruby>て<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>量<rt>りょう</rt></ruby>にすること」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Adding supplies to bring them back to the required level”?"
    ],
    [
     "<ruby>補充<rt>ほじゅう</rt></ruby>",
     "Restocking"
    ],
    [
     "<ruby>廃棄物<rt>はいきぶつ</rt></ruby>",
     "Waste"
    ],
    [
     "アラカルト",
     "À la carte"
    ],
    [
     "<ruby>補充<rt>ほじゅう</rt></ruby>は「<ruby>少なく<rt>すくなく</rt></ruby>なった<ruby>物<rt>もの</rt></ruby>を<ruby>足し<rt>たし</rt></ruby>て<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>量<rt>りょう</rt></ruby>にすること」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Restocking — Adding supplies to bring them back to the required level."
    ]
   ],
   [
    [
     "「<ruby>使わ<rt>つかわ</rt></ruby>なくなり、<ruby>処分<rt>しょぶん</rt></ruby>する<ruby>物<rt>もの</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Items to be thrown away”?"
    ],
    [
     "<ruby>廃棄物<rt>はいきぶつ</rt></ruby>",
     "Waste"
    ],
    [
     "カスターセット",
     "Condiment set"
    ],
    [
     "ビュッフェ",
     "Buffet"
    ],
    [
     "<ruby>廃棄物<rt>はいきぶつ</rt></ruby>は「<ruby>使わ<rt>つかわ</rt></ruby>なくなり、<ruby>処分<rt>しょぶん</rt></ruby>する<ruby>物<rt>もの</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Waste — Items to be thrown away."
    ]
   ],
   [
    [
     "「<ruby>卓上<rt>たくじょう</rt></ruby>の<ruby>塩<rt>しお</rt></ruby>やこしょうなどをまとめたもの」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Table condiments such as salt and pepper together”?"
    ],
    [
     "カスターセット",
     "Condiment set"
    ],
    [
     "アラカルト",
     "À la carte"
    ],
    [
     "ソムリエ",
     "Wine specialist"
    ],
    [
     "カスターセットは「<ruby>卓上<rt>たくじょう</rt></ruby>の<ruby>塩<rt>しお</rt></ruby>やこしょうなどをまとめたもの」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Condiment set — Table condiments such as salt and pepper together."
    ]
   ],
   [
    [
     "「<ruby>決まっ<rt>きまっ</rt></ruby>たコースではなく<ruby>一品<rt>いっぴん</rt></ruby>ずつ<ruby>選ぶ<rt>えらぶ</rt></ruby><ruby>注文<rt>ちゅうもん</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Ordering dishes separately instead of a set course”?"
    ],
    [
     "アラカルト",
     "À la carte"
    ],
    [
     "ビュッフェ",
     "Buffet"
    ],
    [
     "ハラール",
     "Halal"
    ],
    [
     "アラカルトは「<ruby>決まっ<rt>きまっ</rt></ruby>たコースではなく<ruby>一品<rt>いっぴん</rt></ruby>ずつ<ruby>選ぶ<rt>えらぶ</rt></ruby><ruby>注文<rt>ちゅうもん</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "À la carte — Ordering dishes separately instead of a set course."
    ]
   ],
   [
    [
     "「<ruby>並ん<rt>ならん</rt></ruby>だ<ruby>料理<rt>りょうり</rt></ruby>から<ruby>自分<rt>じぶん</rt></ruby>で<ruby>好き<rt>すき</rt></ruby>な<ruby>物<rt>もの</rt></ruby>を<ruby>取る<rt>とる</rt></ruby><ruby>形式<rt>けいしき</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Diners help themselves from a selection of dishes”?"
    ],
    [
     "ビュッフェ",
     "Buffet"
    ],
    [
     "ソムリエ",
     "Wine specialist"
    ],
    [
     "ベジタリアン",
     "Vegetarian"
    ],
    [
     "ビュッフェは「<ruby>並ん<rt>ならん</rt></ruby>だ<ruby>料理<rt>りょうり</rt></ruby>から<ruby>自分<rt>じぶん</rt></ruby>で<ruby>好き<rt>すき</rt></ruby>な<ruby>物<rt>もの</rt></ruby>を<ruby>取る<rt>とる</rt></ruby><ruby>形式<rt>けいしき</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Buffet — Diners help themselves from a selection of dishes."
    ]
   ],
   [
    [
     "「<ruby>料理<rt>りょうり</rt></ruby>に<ruby>合う<rt>あう</rt></ruby>ワインを<ruby>選ぶ<rt>えらぶ</rt></ruby><ruby>専門<rt>せんもん</rt></ruby><ruby>家<rt>か</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A specialist who pairs wine with food”?"
    ],
    [
     "ソムリエ",
     "Wine specialist"
    ],
    [
     "ハラール",
     "Halal"
    ],
    [
     "テイクアウト",
     "Takeout"
    ],
    [
     "ソムリエは「<ruby>料理<rt>りょうり</rt></ruby>に<ruby>合う<rt>あう</rt></ruby>ワインを<ruby>選ぶ<rt>えらぶ</rt></ruby><ruby>専門<rt>せんもん</rt></ruby><ruby>家<rt>か</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Wine specialist — A specialist who pairs wine with food."
    ]
   ],
   [
    [
     "「イスラム<ruby>教<rt>きょう</rt></ruby>の<ruby>教え<rt>おしえ</rt></ruby>で<ruby>許さ<rt>ゆるさ</rt></ruby>れた<ruby>食品<rt>しょくひん</rt></ruby>や<ruby>調理<rt>ちょうり</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Food and preparation permitted under Islamic rules”?"
    ],
    [
     "ハラール",
     "Halal"
    ],
    [
     "ベジタリアン",
     "Vegetarian"
    ],
    [
     "<ruby>食物<rt>しょくもつ</rt></ruby>アレルギー",
     "Food allergy"
    ],
    [
     "ハラールは「イスラム<ruby>教<rt>きょう</rt></ruby>の<ruby>教え<rt>おしえ</rt></ruby>で<ruby>許さ<rt>ゆるさ</rt></ruby>れた<ruby>食品<rt>しょくひん</rt></ruby>や<ruby>調理<rt>ちょうり</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Halal — Food and preparation permitted under Islamic rules."
    ]
   ],
   [
    [
     "「<ruby>肉<rt>にく</rt></ruby>を<ruby>食べ<rt>たべ</rt></ruby>ない<ruby>人<rt>ひと</rt></ruby>を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A term for someone who avoids meat”?"
    ],
    [
     "ベジタリアン",
     "Vegetarian"
    ],
    [
     "テイクアウト",
     "Takeout"
    ],
    [
     "<ruby>原材料<rt>げんざいりょう</rt></ruby>",
     "Ingredients"
    ],
    [
     "ベジタリアンは「<ruby>肉<rt>にく</rt></ruby>を<ruby>食べ<rt>たべ</rt></ruby>ない<ruby>人<rt>ひと</rt></ruby>を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Vegetarian — A term for someone who avoids meat."
    ]
   ],
   [
    [
     "「<ruby>店<rt>みせ</rt></ruby>で<ruby>食べ<rt>たべ</rt></ruby>ずに<ruby>持ち帰る<rt>もちかえる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Taking an order away to eat elsewhere”?"
    ],
    [
     "テイクアウト",
     "Takeout"
    ],
    [
     "<ruby>食物<rt>しょくもつ</rt></ruby>アレルギー",
     "Food allergy"
    ],
    [
     "<ruby>調理場<rt>ちょうりば</rt></ruby>",
     "Kitchen"
    ],
    [
     "テイクアウトは「<ruby>店<rt>みせ</rt></ruby>で<ruby>食べ<rt>たべ</rt></ruby>ずに<ruby>持ち帰る<rt>もちかえる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Takeout — Taking an order away to eat elsewhere."
    ]
   ]
  ],
  "base": 6,
  "terms": 15
 },
 {
  "title": [
   "<ruby>安全<rt>あんぜん</rt></ruby>と<ruby>環境<rt>かんきょう</rt></ruby><ruby>管理<rt>かんり</rt></ruby>",
   "Safety & sustainability"
  ],
  "p": "68–75",
  "v": [
   [
    "<ruby>火災<rt>かさい</rt></ruby>",
    "Fire"
   ],
   [
    "<ruby>地震<rt>じしん</rt></ruby>",
    "Earthquake"
   ],
   [
    "<ruby>非常<rt>ひじょう</rt></ruby><ruby>階段<rt>かいだん</rt></ruby>",
    "Emergency stairs"
   ],
   [
    "<ruby>救急<rt>きゅうきゅう</rt></ruby><ruby>車<rt>しゃ</rt></ruby>",
    "Ambulance"
   ],
   [
    "<ruby>盲導犬<rt>もうどうけん</rt></ruby>",
    "Guide dog"
   ],
   [
    "<ruby>個人<rt>こじん</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>",
    "Personal information"
   ],
   [
    "<ruby>感染<rt>かんせん</rt></ruby><ruby>症<rt>しょう</rt></ruby>",
    "Infection"
   ],
   [
    "<ruby>手すり<rt>てすり</rt></ruby>",
    "Handrail"
   ],
   [
    "<ruby>点検<rt>てんけん</rt></ruby>",
    "Inspection"
   ],
   [
    "<ruby>節水<rt>せっすい</rt></ruby>",
    "Water conservation"
   ],
   [
    "<ruby>分別<rt>ぶんべつ</rt></ruby>",
    "Waste sorting"
   ],
   [
    "<ruby>食中毒<rt>しょくちゅうどく</rt></ruby>",
    "Food poisoning"
   ],
   [
    "<ruby>訓練<rt>くんれん</rt></ruby>",
    "Drill"
   ],
   [
    "<ruby>初期<rt>しょき</rt></ruby><ruby>消火<rt>しょうか</rt></ruby>",
    "Initial fire suppression"
   ]
  ],
  "q": [
   [
    [
     "<ruby>火災<rt>かさい</rt></ruby>です。<ruby>館内<rt>かんない</rt></ruby><ruby>放送<rt>ほうそう</rt></ruby>で<ruby>避難<rt>ひなん</rt></ruby>の<ruby>指示<rt>しじ</rt></ruby>が<ruby>出<rt>で</rt></ruby>ました。<ruby>煙<rt>けむり</rt></ruby>のない<ruby>非常<rt>ひじょう</rt></ruby><ruby>階段<rt>かいだん</rt></ruby>が<ruby>使え<rt>つかえ</rt></ruby>ます。どこへ<ruby>案内<rt>あんない</rt></ruby>しますか。",
     "A fire evacuation is announced. The emergency stairs are clear of smoke. Where do you direct guests?"
    ],
    [
     "<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>非常<rt>ひじょう</rt></ruby><ruby>階段<rt>かいだん</rt></ruby>",
     "Safe emergency stairs"
    ],
    [
     "エレベーター",
     "Elevator"
    ],
    [
     "<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>取り<rt>とり</rt></ruby>に<ruby>客室<rt>きゃくしつ</rt></ruby>へ",
     "Back for luggage"
    ],
    [
     "<ruby>周り<rt>まわり</rt></ruby>に<ruby>知ら<rt>しら</rt></ruby>せ、119<ruby>番<rt>ばん</rt></ruby><ruby>通報<rt>つうほう</rt></ruby>と<ruby>避難<rt>ひなん</rt></ruby><ruby>誘導<rt>ゆうどう</rt></ruby>を<ruby>行い<rt>おこない</rt></ruby>ます。<ruby>初期<rt>しょき</rt></ruby><ruby>消火<rt>しょうか</rt></ruby>は<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>時<rt>とき</rt></ruby>だけです。<ruby>地震<rt>じしん</rt></ruby>の<ruby>際<rt>さい</rt></ruby>もエレベーターは<ruby>使い<rt>つかい</rt></ruby>ません。",
     "Alert others, call 119 and guide evacuation. Only fight an early fire if safe. Avoid elevators in earthquakes too."
    ]
   ],
   [
    [
     "<ruby>急病<rt>きゅうびょう</rt></ruby>で<ruby>救急<rt>きゅうきゅう</rt></ruby><ruby>車<rt>しゃ</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>です。<ruby>日本<rt>にほん</rt></ruby>で<ruby>何番<rt>なんばん</rt></ruby>に<ruby>電話<rt>でんわ</rt></ruby>しますか。",
     "A medical emergency requires an ambulance in Japan. What number do you call?"
    ],
    [
     "119<ruby>番<rt>ばん</rt></ruby>",
     "119"
    ],
    [
     "110<ruby>番<rt>ばん</rt></ruby>",
     "110"
    ],
    [
     "117<ruby>番<rt>ばん</rt></ruby>",
     "117"
    ],
    [
     "<ruby>施設<rt>しせつ</rt></ruby><ruby>名<rt>めい</rt></ruby>、<ruby>住所<rt>じゅうしょ</rt></ruby>、<ruby>症状<rt>しょうじょう</rt></ruby>を<ruby>伝え<rt>つたえ</rt></ruby>ます。<ruby>事故<rt>じこ</rt></ruby>や<ruby>災害<rt>さいがい</rt></ruby>に<ruby>備え<rt>そなえ</rt></ruby>てマニュアルを<ruby>読み<rt>よみ</rt></ruby>、<ruby>訓練<rt>くんれん</rt></ruby>します。",
     "Give the property name, address and symptoms. Read emergency procedures and practice drills."
    ]
   ],
   [
    [
     "<ruby>事故<rt>じこ</rt></ruby>や<ruby>情報<rt>じょうほう</rt></ruby><ruby>漏えい<rt>ろうえい</rt></ruby>を<ruby>防ぐ<rt>ふせぐ</rt></ruby><ruby>行動<rt>こうどう</rt></ruby>はどれですか。",
     "Which action protects guest information or prevents accidents?"
    ],
    [
     "<ruby>名簿<rt>めいぼ</rt></ruby>を<ruby>安全<rt>あんぜん</rt></ruby>に<ruby>保管<rt>ほかん</rt></ruby>する",
     "Store the register securely"
    ],
    [
     "<ruby>火<rt>ひ</rt></ruby>の<ruby>近く<rt>ちかく</rt></ruby>に<ruby>新聞<rt>しんぶん</rt></ruby>を<ruby>積む<rt>つむ</rt></ruby>",
     "Stack papers near a flame"
    ],
    [
     "パスワードを<ruby>公開<rt>こうかい</rt></ruby>する",
     "Post passwords publicly"
    ],
    [
     "<ruby>個人<rt>こじん</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>とネットワークを<ruby>守り<rt>まもり</rt></ruby>ます。<ruby>燃え<rt>もえ</rt></ruby>やすい<ruby>物<rt>もの</rt></ruby>は<ruby>火<rt>ひ</rt></ruby>から<ruby>離し<rt>はなし</rt></ruby>、<ruby>吸い殻<rt>すいがら</rt></ruby>を<ruby>正しく<rt>ただしく</rt></ruby><ruby>処理<rt>しょり</rt></ruby>します。",
     "Protect personal data and networks. Keep flammables away from heat and dispose of cigarette ends properly."
    ]
   ],
   [
    [
     "<ruby>盲導犬<rt>もうどうけん</rt></ruby>と<ruby>一緒<rt>いっしょ</rt></ruby>の<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>来ま<rt>きま</rt></ruby>した。どうしますか。",
     "A guest arrives with a guide dog. How do you respond?"
    ],
    [
     "<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>受け入れ<rt>うけいれ</rt></ruby>、<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>手助け<rt>てだすけ</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Welcome both and ask what help is needed"
    ],
    [
     "<ruby>犬<rt>いぬ</rt></ruby>だけ<ruby>外<rt>そと</rt></ruby>に<ruby>残す<rt>のこす</rt></ruby>",
     "Leave the dog outside"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby>を<ruby>断る<rt>ことわる</rt></ruby>",
     "Refuse the stay"
    ],
    [
     "<ruby>盲導犬<rt>もうどうけん</rt></ruby>はペットとは<ruby>違い<rt>ちがい</rt></ruby>ます。<ruby>高齢<rt>こうれい</rt></ruby>の<ruby>方<rt>ほう</rt></ruby>にも<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>支援<rt>しえん</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Guide dogs are distinct from pets. Also ask older guests what support they want."
    ]
   ],
   [
    [
     "<ruby>湿度<rt>しつど</rt></ruby>が<ruby>高く<rt>たかく</rt></ruby>、<ruby>壁<rt>かべ</rt></ruby>に<ruby>汚れ<rt>よごれ</rt></ruby>があります。どうしますか。",
     "Humidity is high and a wall is dirty. What do you do?"
    ],
    [
     "すぐに<ruby>清掃<rt>せいそう</rt></ruby>し、カビや<ruby>害虫<rt>がいちゅう</rt></ruby>を<ruby>防ぐ<rt>ふせぐ</rt></ruby>",
     "Clean promptly and prevent mold and pests"
    ],
    [
     "<ruby>家具<rt>かぐ</rt></ruby>で<ruby>隠す<rt>かくす</rt></ruby>",
     "Hide it behind furniture"
    ],
    [
     "<ruby>香水<rt>こうすい</rt></ruby>をかける",
     "Spray perfume"
    ],
    [
     "<ruby>手洗い<rt>てあらい</rt></ruby>、うがい、<ruby>制服<rt>せいふく</rt></ruby>の<ruby>清潔<rt>せいけつ</rt></ruby>にも<ruby>気<rt>き</rt></ruby>をつけ、<ruby>食中毒<rt>しょくちゅうどく</rt></ruby>や<ruby>感染<rt>かんせん</rt></ruby><ruby>症<rt>しょう</rt></ruby>を<ruby>防ぎ<rt>ふせぎ</rt></ruby>ます。",
     "Practice handwashing and gargling and keep uniforms clean as part of hygiene routines."
    ]
   ],
   [
    [
     "<ruby>廊下<rt>ろうか</rt></ruby>の<ruby>手すり<rt>てすり</rt></ruby>が<ruby>動き<rt>うごき</rt></ruby>ます。どうしますか。",
     "A corridor handrail is loose. What do you do?"
    ],
    [
     "<ruby>使用<rt>しよう</rt></ruby>を<ruby>止め<rt>とめ</rt></ruby>、<ruby>責任<rt>せきにん</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>する",
     "Stop use and report to the manager"
    ],
    [
     "<ruby>次<rt>つぎ</rt></ruby>の<ruby>月<rt>つき</rt></ruby>まで<ruby>待つ<rt>まつ</rt></ruby>",
     "Wait until next month"
    ],
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>に<ruby>直し<rt>なおし</rt></ruby>てもらう",
     "Ask a guest to fix it"
    ],
    [
     "<ruby>空調<rt>くうちょう</rt></ruby>や<ruby>備品<rt>びひん</rt></ruby>も<ruby>点検<rt>てんけん</rt></ruby>し、スロープの<ruby>要望<rt>ようぼう</rt></ruby>は<ruby>記録<rt>きろく</rt></ruby>します。<ruby>裏<rt>うら</rt></ruby>の<ruby>作業場<rt>さぎょうば</rt></ruby>も<ruby>整理<rt>せいり</rt></ruby>します。",
     "Inspect air conditioning and fixtures, record ramp requests and keep staff areas tidy."
    ]
   ],
   [
    [
     "<ruby>環境<rt>かんきょう</rt></ruby>を<ruby>守る<rt>まもる</rt></ruby>ためにできることはどれですか。",
     "What helps protect the environment?"
    ],
    [
     "<ruby>節電<rt>せつでん</rt></ruby>と<ruby>節水<rt>せっすい</rt></ruby>をし、ごみを<ruby>分別<rt>ぶんべつ</rt></ruby>する",
     "Save power and water and sort waste"
    ],
    [
     "<ruby>紙<rt>かみ</rt></ruby>を<ruby>多く<rt>おおく</rt></ruby><ruby>使う<rt>つかう</rt></ruby>",
     "Use more paper"
    ],
    [
     "<ruby>空室<rt>くうしつ</rt></ruby>の<ruby>照明<rt>しょうめい</rt></ruby>をつけたままにする",
     "Leave lights on in empty rooms"
    ],
    [
     "<ruby>紙<rt>かみ</rt></ruby>の<ruby>無駄<rt>むだ</rt></ruby>を<ruby>減らし<rt>へらし</rt></ruby>、<ruby>資源<rt>しげん</rt></ruby>の<ruby>再<rt>さい</rt></ruby><ruby>利用<rt>りよう</rt></ruby>を<ruby>提案<rt>ていあん</rt></ruby>することもSDGsにつながります。",
     "Reduce paper waste and suggest recycling to support the Sustainable Development Goals."
    ]
   ],
   [
    [
     "<ruby>避難<rt>ひなん</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>で<ruby>一つ<rt>ひとつ</rt></ruby>の<ruby>通路<rt>つうろ</rt></ruby>が<ruby>使え<rt>つかえ</rt></ruby>ない<ruby>設定<rt>せってい</rt></ruby>です。<ruby>普段<rt>ふだん</rt></ruby>から<ruby>何を<rt>なにを</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>しますか。",
     "One corridor is blocked in an evacuation drill. What should you check in advance?"
    ],
    [
     "<ruby>二<rt>に</rt></ruby><ruby>方向<rt>ほうこう</rt></ruby>の<ruby>避難<rt>ひなん</rt></ruby><ruby>経路<rt>けいろ</rt></ruby>",
     "Two escape routes"
    ],
    [
     "<ruby>一番<rt>いちばん</rt></ruby><ruby>近い<rt>ちかい</rt></ruby><ruby>出口<rt>でぐち</rt></ruby>だけ",
     "Only the closest exit"
    ],
    [
     "<ruby>売店<rt>ばいてん</rt></ruby>の<ruby>営業時間<rt>えいぎょうじかん</rt></ruby>",
     "Shop hours"
    ],
    [
     "<ruby>別<rt>べつ</rt></ruby>の<ruby>道<rt>みち</rt></ruby>も<ruby>案内<rt>あんない</rt></ruby>できるようにします。<ruby>火災報知器<rt>かさいほうちき</rt></ruby>や<ruby>消火<rt>しょうか</rt></ruby><ruby>器<rt>き</rt></ruby>の<ruby>場所<rt>ばしょ</rt></ruby>と<ruby>使い<rt>つかい</rt></ruby><ruby>方<rt>かた</rt></ruby>も<ruby>覚え<rt>おぼえ</rt></ruby>ます。",
     "Know an alternate route and the locations and use of alarms and extinguishers."
    ]
   ],
   [
    [
     "ロビーに<ruby>不審<rt>ふしん</rt></ruby>な<ruby>荷物<rt>にもつ</rt></ruby>があります。どうしますか。",
     "You see a suspicious package in the lobby. What do you do?"
    ],
    [
     "<ruby>触ら<rt>さわら</rt></ruby>ず、<ruby>人<rt>ひと</rt></ruby>を<ruby>離し<rt>はなし</rt></ruby>て<ruby>責任<rt>せきにん</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>知ら<rt>しら</rt></ruby>せる",
     "Keep people away, do not touch and notify management"
    ],
    [
     "<ruby>開け<rt>あけ</rt></ruby>て<ruby>中<rt>なか</rt></ruby>を<ruby>見る<rt>みる</rt></ruby>",
     "Open and inspect"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby>に<ruby>移す<rt>うつす</rt></ruby>",
     "Move it to a guest room"
    ],
    [
     "<ruby>不審<rt>ふしん</rt></ruby><ruby>物<rt>ぶつ</rt></ruby>や<ruby>不審<rt>ふしん</rt></ruby>な<ruby>行動<rt>こうどう</rt></ruby>に<ruby>注意<rt>ちゅうい</rt></ruby>し、<ruby>施設<rt>しせつ</rt></ruby>の<ruby>安全<rt>あんぜん</rt></ruby><ruby>手順<rt>てじゅん</rt></ruby>に<ruby>従い<rt>したがい</rt></ruby>ます。",
     "Watch for suspicious objects or behavior and follow the property’s safety procedures."
    ]
   ],
   [
    [
     "<ruby>案内<rt>あんない</rt></ruby><ruby>状<rt>じょう</rt></ruby>のために<ruby>顧客<rt>こきゃく</rt></ruby><ruby>名簿<rt>めいぼ</rt></ruby>を<ruby>私物<rt>しぶつ</rt></ruby>のパソコンに<ruby>入れ<rt>いれ</rt></ruby>、<ruby>家<rt>いえ</rt></ruby>で<ruby>作業<rt>さぎょう</rt></ruby>したいです。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You want to copy the mailing list onto a personal laptop for home use. Which option fits?"
    ],
    [
     "<ruby>持ち出さ<rt>もちださ</rt></ruby>ない",
     "Keep data on site"
    ],
    [
     "<ruby>火<rt>ひ</rt></ruby>から<ruby>離す<rt>はなす</rt></ruby>",
     "Keep away from flames"
    ],
    [
     "<ruby>吸い殻<rt>すいがら</rt></ruby>を<ruby>安全<rt>あんぜん</rt></ruby>に<ruby>処理<rt>しょり</rt></ruby>する",
     "Dispose of cigarette ends safely"
    ],
    [
     "<ruby>顧客<rt>こきゃく</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>の<ruby>漏えい<rt>ろうえい</rt></ruby>を<ruby>防ぎ<rt>ふせぎ</rt></ruby>ます。",
     "Protect guest information against disclosure."
    ]
   ],
   [
    [
     "ストーブのすぐ<ruby>横<rt>よこ</rt></ruby>に<ruby>古い<rt>ふるい</rt></ruby><ruby>雑誌<rt>ざっし</rt></ruby>とシーツがあります。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Old magazines and sheets are beside a heater. Which option fits?"
    ],
    [
     "<ruby>火<rt>ひ</rt></ruby>から<ruby>離す<rt>はなす</rt></ruby>",
     "Keep away from flames"
    ],
    [
     "<ruby>吸い殻<rt>すいがら</rt></ruby>を<ruby>安全<rt>あんぜん</rt></ruby>に<ruby>処理<rt>しょり</rt></ruby>する",
     "Dispose of cigarette ends safely"
    ],
    [
     "<ruby>持ち出さ<rt>もちださ</rt></ruby>ない",
     "Keep data on site"
    ],
    [
     "<ruby>紙<rt>かみ</rt></ruby>や<ruby>布<rt>ぬの</rt></ruby>は<ruby>燃え<rt>もえ</rt></ruby>やすい<ruby>物<rt>もの</rt></ruby>です。",
     "Paper and cloth catch fire easily."
    ]
   ],
   [
    [
     "<ruby>喫煙<rt>きつえん</rt></ruby><ruby>所<rt>しょ</rt></ruby>の<ruby>灰皿<rt>はいざら</rt></ruby>を<ruby>片付け<rt>かたづけ</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You are clearing ashtrays in the smoking area. Which option fits?"
    ],
    [
     "<ruby>吸い殻<rt>すいがら</rt></ruby>を<ruby>安全<rt>あんぜん</rt></ruby>に<ruby>処理<rt>しょり</rt></ruby>する",
     "Dispose of cigarette ends safely"
    ],
    [
     "<ruby>持ち出さ<rt>もちださ</rt></ruby>ない",
     "Keep data on site"
    ],
    [
     "<ruby>火<rt>ひ</rt></ruby>から<ruby>離す<rt>はなす</rt></ruby>",
     "Keep away from flames"
    ],
    [
     "<ruby>火<rt>ひ</rt></ruby>が<ruby>残っ<rt>のこっ</rt></ruby>ていないか<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Make sure no embers remain."
    ]
   ],
   [
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby>の<ruby>冷房<rt>れいぼう</rt></ruby>から<ruby>変<rt>へん</rt></ruby>な<ruby>音<rt>おと</rt></ruby>がします。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "An air conditioner makes an unusual noise. Which option fits?"
    ],
    [
     "<ruby>設備<rt>せつび</rt></ruby>の<ruby>点検<rt>てんけん</rt></ruby>",
     "Equipment inspection"
    ],
    [
     "<ruby>整理<rt>せいり</rt></ruby><ruby>整頓<rt>せいとん</rt></ruby>",
     "Organizing the workspace"
    ],
    [
     "<ruby>資源<rt>しげん</rt></ruby>の<ruby>再<rt>さい</rt></ruby><ruby>利用<rt>りよう</rt></ruby>",
     "Reusing resources"
    ],
    [
     "<ruby>異常<rt>いじょう</rt></ruby>をすぐ<ruby>管理<rt>かんり</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "Report the fault promptly."
    ]
   ],
   [
    [
     "<ruby>従業<rt>じゅうぎょう</rt></ruby><ruby>員<rt>いん</rt></ruby><ruby>用<rt>よう</rt></ruby>の<ruby>通路<rt>つうろ</rt></ruby>に<ruby>備品<rt>びひん</rt></ruby>や<ruby>書類<rt>しょるい</rt></ruby>が<ruby>積ん<rt>つん</rt></ruby>であります。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Supplies and papers block a staff passage. Which option fits?"
    ],
    [
     "<ruby>整理<rt>せいり</rt></ruby><ruby>整頓<rt>せいとん</rt></ruby>",
     "Organizing the workspace"
    ],
    [
     "<ruby>資源<rt>しげん</rt></ruby>の<ruby>再<rt>さい</rt></ruby><ruby>利用<rt>りよう</rt></ruby>",
     "Reusing resources"
    ],
    [
     "<ruby>設備<rt>せつび</rt></ruby>の<ruby>点検<rt>てんけん</rt></ruby>",
     "Equipment inspection"
    ],
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>に<ruby>見え<rt>みえ</rt></ruby>ない<ruby>場所<rt>ばしょ</rt></ruby>も<ruby>安全<rt>あんぜん</rt></ruby>にします。",
     "Staff-only areas must also be safe."
    ]
   ],
   [
    [
     "<ruby>使える<rt>つかえる</rt></ruby><ruby>箱<rt>ばこ</rt></ruby>を<ruby>捨て<rt>すて</rt></ruby>ずにもう<ruby>一度<rt>いちど</rt></ruby><ruby>使う<rt>つかう</rt></ruby><ruby>案<rt>あん</rt></ruby>を<ruby>出し<rt>だし</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You propose using sound boxes again instead of throwing them away. Which option fits?"
    ],
    [
     "<ruby>資源<rt>しげん</rt></ruby>の<ruby>再<rt>さい</rt></ruby><ruby>利用<rt>りよう</rt></ruby>",
     "Reusing resources"
    ],
    [
     "<ruby>設備<rt>せつび</rt></ruby>の<ruby>点検<rt>てんけん</rt></ruby>",
     "Equipment inspection"
    ],
    [
     "<ruby>整理<rt>せいり</rt></ruby><ruby>整頓<rt>せいとん</rt></ruby>",
     "Organizing the workspace"
    ],
    [
     "ごみと<ruby>新しい<rt>あたらしい</rt></ruby><ruby>資源<rt>しげん</rt></ruby>の<ruby>使用<rt>しよう</rt></ruby>を<ruby>減ら<rt>へら</rt></ruby>せます。",
     "This cuts waste and demand for new materials."
    ]
   ],
   [
    [
     "<ruby>周囲<rt>しゅうい</rt></ruby>への<ruby>連絡<rt>れんらく</rt></ruby>と<ruby>避難<rt>ひなん</rt></ruby>が<ruby>進ん<rt>すすん</rt></ruby>でいます。<ruby>訓練<rt>くんれん</rt></ruby>を<ruby>受け<rt>うけ</rt></ruby>た<ruby>係<rt>かかり</rt></ruby>が<ruby>安全<rt>あんぜん</rt></ruby>に<ruby>消火<rt>しょうか</rt></ruby><ruby>器<rt>き</rt></ruby>で<ruby>小さな<rt>ちいさな</rt></ruby><ruby>火<rt>ひ</rt></ruby>を<ruby>消す<rt>けす</rt></ruby><ruby>活動<rt>かつどう</rt></ruby>は？",
     "People are alerted and evacuating. What is a trained person safely using an extinguisher on a small fire doing?"
    ],
    [
     "<ruby>初期<rt>しょき</rt></ruby><ruby>消火<rt>しょうか</rt></ruby>",
     "Initial fire suppression"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby>を<ruby>優先<rt>ゆうせん</rt></ruby>する",
     "Prioritize evacuation"
    ],
    [
     "<ruby>消防<rt>しょうぼう</rt></ruby>への<ruby>通報<rt>つうほう</rt></ruby>",
     "Call the fire service"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby>できる<ruby>道<rt>みち</rt></ruby>と<ruby>安全<rt>あんぜん</rt></ruby>を<ruby>確保<rt>かくほ</rt></ruby>できる<ruby>時<rt>とき</rt></ruby>に<ruby>限り<rt>かぎり</rt></ruby>ます。",
     "Only when an escape route and safety are assured."
    ]
   ],
   [
    [
     "<ruby>火<rt>ひ</rt></ruby>が<ruby>天井<rt>てんじょう</rt></ruby>に<ruby>届き<rt>とどき</rt></ruby>ました。<ruby>消火<rt>しょうか</rt></ruby><ruby>器<rt>き</rt></ruby>を<ruby>持っ<rt>もっ</rt></ruby>ている<ruby>従業<rt>じゅうぎょう</rt></ruby><ruby>員<rt>いん</rt></ruby>はどうしますか。",
     "Flames have reached the ceiling. What should the staff member with the portable extinguisher prioritize?"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby>を<ruby>優先<rt>ゆうせん</rt></ruby>する",
     "Prioritize evacuation"
    ],
    [
     "<ruby>消防<rt>しょうぼう</rt></ruby>への<ruby>通報<rt>つうほう</rt></ruby>",
     "Call the fire service"
    ],
    [
     "<ruby>初期<rt>しょき</rt></ruby><ruby>消火<rt>しょうか</rt></ruby>",
     "Initial fire suppression"
    ],
    [
     "<ruby>無理<rt>むり</rt></ruby>に<ruby>消火<rt>しょうか</rt></ruby>を<ruby>続け<rt>つづけ</rt></ruby>ず、<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>場所<rt>ばしょ</rt></ruby>へ<ruby>逃げ<rt>にげ</rt></ruby>ます。",
     "Stop attempting to fight the fire and get to safety."
    ]
   ],
   [
    [
     "「<ruby>火事<rt>かじ</rt></ruby>です。<ruby>住所<rt>じゅうしょ</rt></ruby>は…」と119<ruby>番<rt>ばん</rt></ruby>の<ruby>相手<rt>あいて</rt></ruby>に<ruby>伝え<rt>つたえ</rt></ruby>ています。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You tell the operator at 119 there is a fire and give the address. Which option fits?"
    ],
    [
     "<ruby>消防<rt>しょうぼう</rt></ruby>への<ruby>通報<rt>つうほう</rt></ruby>",
     "Call the fire service"
    ],
    [
     "<ruby>初期<rt>しょき</rt></ruby><ruby>消火<rt>しょうか</rt></ruby>",
     "Initial fire suppression"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby>を<ruby>優先<rt>ゆうせん</rt></ruby>する",
     "Prioritize evacuation"
    ],
    [
     "<ruby>場所<rt>ばしょ</rt></ruby>と<ruby>状況<rt>じょうきょう</rt></ruby>を<ruby>詳しく<rt>くわしく</rt></ruby><ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "Give the location and conditions clearly."
    ]
   ],
   [
    [
     "「<ruby>建物<rt>たてもの</rt></ruby>などが<ruby>燃える<rt>もえる</rt></ruby><ruby>災害<rt>さいがい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “An emergency involving a burning building”?"
    ],
    [
     "<ruby>火災<rt>かさい</rt></ruby>",
     "Fire"
    ],
    [
     "<ruby>地震<rt>じしん</rt></ruby>",
     "Earthquake"
    ],
    [
     "<ruby>救急<rt>きゅうきゅう</rt></ruby><ruby>車<rt>しゃ</rt></ruby>",
     "Ambulance"
    ],
    [
     "<ruby>火災<rt>かさい</rt></ruby>は「<ruby>建物<rt>たてもの</rt></ruby>などが<ruby>燃える<rt>もえる</rt></ruby><ruby>災害<rt>さいがい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Fire — An emergency involving a burning building."
    ]
   ],
   [
    [
     "「<ruby>地面<rt>じめん</rt></ruby>が<ruby>大きく<rt>おおきく</rt></ruby><ruby>揺れる<rt>ゆれる</rt></ruby><ruby>現象<rt>げんしょう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A natural event involving shaking ground”?"
    ],
    [
     "<ruby>地震<rt>じしん</rt></ruby>",
     "Earthquake"
    ],
    [
     "<ruby>非常<rt>ひじょう</rt></ruby><ruby>階段<rt>かいだん</rt></ruby>",
     "Emergency stairs"
    ],
    [
     "<ruby>盲導犬<rt>もうどうけん</rt></ruby>",
     "Guide dog"
    ],
    [
     "<ruby>地震<rt>じしん</rt></ruby>は「<ruby>地面<rt>じめん</rt></ruby>が<ruby>大きく<rt>おおきく</rt></ruby><ruby>揺れる<rt>ゆれる</rt></ruby><ruby>現象<rt>げんしょう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Earthquake — A natural event involving shaking ground."
    ]
   ],
   [
    [
     "「<ruby>避難<rt>ひなん</rt></ruby>するために<ruby>使う<rt>つかう</rt></ruby><ruby>階段<rt>かいだん</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Stairs used for emergency evacuation”?"
    ],
    [
     "<ruby>非常<rt>ひじょう</rt></ruby><ruby>階段<rt>かいだん</rt></ruby>",
     "Emergency stairs"
    ],
    [
     "<ruby>救急<rt>きゅうきゅう</rt></ruby><ruby>車<rt>しゃ</rt></ruby>",
     "Ambulance"
    ],
    [
     "<ruby>個人<rt>こじん</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>",
     "Personal information"
    ],
    [
     "<ruby>非常<rt>ひじょう</rt></ruby><ruby>階段<rt>かいだん</rt></ruby>は「<ruby>避難<rt>ひなん</rt></ruby>するために<ruby>使う<rt>つかう</rt></ruby><ruby>階段<rt>かいだん</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Emergency stairs — Stairs used for emergency evacuation."
    ]
   ],
   [
    [
     "「<ruby>急病<rt>きゅうびょう</rt></ruby><ruby>人<rt>にん</rt></ruby>などを<ruby>病院<rt>びょういん</rt></ruby>へ<ruby>運ぶ<rt>はこぶ</rt></ruby><ruby>車<rt>くるま</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A vehicle taking emergency patients to hospital”?"
    ],
    [
     "<ruby>救急<rt>きゅうきゅう</rt></ruby><ruby>車<rt>しゃ</rt></ruby>",
     "Ambulance"
    ],
    [
     "<ruby>盲導犬<rt>もうどうけん</rt></ruby>",
     "Guide dog"
    ],
    [
     "<ruby>感染<rt>かんせん</rt></ruby><ruby>症<rt>しょう</rt></ruby>",
     "Infection"
    ],
    [
     "<ruby>救急<rt>きゅうきゅう</rt></ruby><ruby>車<rt>しゃ</rt></ruby>は「<ruby>急病<rt>きゅうびょう</rt></ruby><ruby>人<rt>にん</rt></ruby>などを<ruby>病院<rt>びょういん</rt></ruby>へ<ruby>運ぶ<rt>はこぶ</rt></ruby><ruby>車<rt>くるま</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Ambulance — A vehicle taking emergency patients to hospital."
    ]
   ],
   [
    [
     "「<ruby>目<rt>め</rt></ruby>が<ruby>不<rt>ふ</rt></ruby><ruby>自由<rt>じゆう</rt></ruby>な<ruby>方<rt>ほう</rt></ruby>の<ruby>歩行<rt>ほこう</rt></ruby>を<ruby>助ける<rt>たすける</rt></ruby><ruby>犬<rt>いぬ</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A dog trained to guide a visually impaired person”?"
    ],
    [
     "<ruby>盲導犬<rt>もうどうけん</rt></ruby>",
     "Guide dog"
    ],
    [
     "<ruby>個人<rt>こじん</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>",
     "Personal information"
    ],
    [
     "<ruby>手すり<rt>てすり</rt></ruby>",
     "Handrail"
    ],
    [
     "<ruby>盲導犬<rt>もうどうけん</rt></ruby>は「<ruby>目<rt>め</rt></ruby>が<ruby>不<rt>ふ</rt></ruby><ruby>自由<rt>じゆう</rt></ruby>な<ruby>方<rt>ほう</rt></ruby>の<ruby>歩行<rt>ほこう</rt></ruby>を<ruby>助ける<rt>たすける</rt></ruby><ruby>犬<rt>いぬ</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Guide dog — A dog trained to guide a visually impaired person."
    ]
   ],
   [
    [
     "「<ruby>氏名<rt>しめい</rt></ruby>や<ruby>住所<rt>じゅうしょ</rt></ruby>など<ruby>本人<rt>ほんにん</rt></ruby>が<ruby>分かる<rt>わかる</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Identifying details such as names and addresses”?"
    ],
    [
     "<ruby>個人<rt>こじん</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>",
     "Personal information"
    ],
    [
     "<ruby>感染<rt>かんせん</rt></ruby><ruby>症<rt>しょう</rt></ruby>",
     "Infection"
    ],
    [
     "<ruby>点検<rt>てんけん</rt></ruby>",
     "Inspection"
    ],
    [
     "<ruby>個人<rt>こじん</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>は「<ruby>氏名<rt>しめい</rt></ruby>や<ruby>住所<rt>じゅうしょ</rt></ruby>など<ruby>本人<rt>ほんにん</rt></ruby>が<ruby>分かる<rt>わかる</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Personal information — Identifying details such as names and addresses."
    ]
   ],
   [
    [
     "「ウイルスや<ruby>細菌<rt>さいきん</rt></ruby>などが<ruby>原因<rt>げんいん</rt></ruby>で<ruby>起こる<rt>おこる</rt></ruby><ruby>病気<rt>びょうき</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Illness caused by viruses or bacteria”?"
    ],
    [
     "<ruby>感染<rt>かんせん</rt></ruby><ruby>症<rt>しょう</rt></ruby>",
     "Infection"
    ],
    [
     "<ruby>手すり<rt>てすり</rt></ruby>",
     "Handrail"
    ],
    [
     "<ruby>節水<rt>せっすい</rt></ruby>",
     "Water conservation"
    ],
    [
     "<ruby>感染<rt>かんせん</rt></ruby><ruby>症<rt>しょう</rt></ruby>は「ウイルスや<ruby>細菌<rt>さいきん</rt></ruby>などが<ruby>原因<rt>げんいん</rt></ruby>で<ruby>起こる<rt>おこる</rt></ruby><ruby>病気<rt>びょうき</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Infection — Illness caused by viruses or bacteria."
    ]
   ],
   [
    [
     "「<ruby>階段<rt>かいだん</rt></ruby>で<ruby>体<rt>からだ</rt></ruby>を<ruby>支える<rt>ささえる</rt></ruby>ためにつかむ<ruby>物<rt>もの</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “A support you grip while using stairs”?"
    ],
    [
     "<ruby>手すり<rt>てすり</rt></ruby>",
     "Handrail"
    ],
    [
     "<ruby>点検<rt>てんけん</rt></ruby>",
     "Inspection"
    ],
    [
     "<ruby>分別<rt>ぶんべつ</rt></ruby>",
     "Waste sorting"
    ],
    [
     "<ruby>手すり<rt>てすり</rt></ruby>は「<ruby>階段<rt>かいだん</rt></ruby>で<ruby>体<rt>からだ</rt></ruby>を<ruby>支える<rt>ささえる</rt></ruby>ためにつかむ<ruby>物<rt>もの</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Handrail — A support you grip while using stairs."
    ]
   ],
   [
    [
     "「<ruby>設備<rt>せつび</rt></ruby>に<ruby>故障<rt>こしょう</rt></ruby>がないか<ruby>調べる<rt>しらべる</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Checking equipment for faults”?"
    ],
    [
     "<ruby>点検<rt>てんけん</rt></ruby>",
     "Inspection"
    ],
    [
     "<ruby>節水<rt>せっすい</rt></ruby>",
     "Water conservation"
    ],
    [
     "<ruby>食中毒<rt>しょくちゅうどく</rt></ruby>",
     "Food poisoning"
    ],
    [
     "<ruby>点検<rt>てんけん</rt></ruby>は「<ruby>設備<rt>せつび</rt></ruby>に<ruby>故障<rt>こしょう</rt></ruby>がないか<ruby>調べる<rt>しらべる</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Inspection — Checking equipment for faults."
    ]
   ],
   [
    [
     "「<ruby>水<rt>みず</rt></ruby>の<ruby>無駄<rt>むだ</rt></ruby>を<ruby>減らす<rt>へらす</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Reducing unnecessary water use”?"
    ],
    [
     "<ruby>節水<rt>せっすい</rt></ruby>",
     "Water conservation"
    ],
    [
     "<ruby>分別<rt>ぶんべつ</rt></ruby>",
     "Waste sorting"
    ],
    [
     "<ruby>訓練<rt>くんれん</rt></ruby>",
     "Drill"
    ],
    [
     "<ruby>節水<rt>せっすい</rt></ruby>は「<ruby>水<rt>みず</rt></ruby>の<ruby>無駄<rt>むだ</rt></ruby>を<ruby>減らす<rt>へらす</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Water conservation — Reducing unnecessary water use."
    ]
   ],
   [
    [
     "「ごみを<ruby>種類<rt>しゅるい</rt></ruby>ごとに<ruby>分ける<rt>わける</rt></ruby>こと」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Separating waste by type”?"
    ],
    [
     "<ruby>分別<rt>ぶんべつ</rt></ruby>",
     "Waste sorting"
    ],
    [
     "<ruby>食中毒<rt>しょくちゅうどく</rt></ruby>",
     "Food poisoning"
    ],
    [
     "<ruby>初期<rt>しょき</rt></ruby><ruby>消火<rt>しょうか</rt></ruby>",
     "Initial fire suppression"
    ],
    [
     "<ruby>分別<rt>ぶんべつ</rt></ruby>は「ごみを<ruby>種類<rt>しゅるい</rt></ruby>ごとに<ruby>分ける<rt>わける</rt></ruby>こと」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Waste sorting — Separating waste by type."
    ]
   ],
   [
    [
     "「<ruby>汚染<rt>おせん</rt></ruby>された<ruby>食品<rt>しょくひん</rt></ruby>などが<ruby>原因<rt>げんいん</rt></ruby>で<ruby>起こる<rt>おこる</rt></ruby><ruby>健康<rt>けんこう</rt></ruby><ruby>被害<rt>ひがい</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Illness caused by contaminated food”?"
    ],
    [
     "<ruby>食中毒<rt>しょくちゅうどく</rt></ruby>",
     "Food poisoning"
    ],
    [
     "<ruby>訓練<rt>くんれん</rt></ruby>",
     "Drill"
    ],
    [
     "<ruby>火災<rt>かさい</rt></ruby>",
     "Fire"
    ],
    [
     "<ruby>食中毒<rt>しょくちゅうどく</rt></ruby>は「<ruby>汚染<rt>おせん</rt></ruby>された<ruby>食品<rt>しょくひん</rt></ruby>などが<ruby>原因<rt>げんいん</rt></ruby>で<ruby>起こる<rt>おこる</rt></ruby><ruby>健康<rt>けんこう</rt></ruby><ruby>被害<rt>ひがい</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Food poisoning — Illness caused by contaminated food."
    ]
   ],
   [
    [
     "「<ruby>本当<rt>ほんとう</rt></ruby>の<ruby>災害<rt>さいがい</rt></ruby>に<ruby>備え<rt>そなえ</rt></ruby>て<ruby>動き<rt>うごき</rt></ruby><ruby>方<rt>かた</rt></ruby>を<ruby>練習<rt>れんしゅう</rt></ruby>すること」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Practicing how to act in a real disaster”?"
    ],
    [
     "<ruby>訓練<rt>くんれん</rt></ruby>",
     "Drill"
    ],
    [
     "<ruby>初期<rt>しょき</rt></ruby><ruby>消火<rt>しょうか</rt></ruby>",
     "Initial fire suppression"
    ],
    [
     "<ruby>地震<rt>じしん</rt></ruby>",
     "Earthquake"
    ],
    [
     "<ruby>訓練<rt>くんれん</rt></ruby>は「<ruby>本当<rt>ほんとう</rt></ruby>の<ruby>災害<rt>さいがい</rt></ruby>に<ruby>備え<rt>そなえ</rt></ruby>て<ruby>動き<rt>うごき</rt></ruby><ruby>方<rt>かた</rt></ruby>を<ruby>練習<rt>れんしゅう</rt></ruby>すること」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Drill — Practicing how to act in a real disaster."
    ]
   ],
   [
    [
     "「<ruby>火<rt>ひ</rt></ruby>が<ruby>小さい<rt>ちいさい</rt></ruby><ruby>段階<rt>だんかい</rt></ruby>で<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>範囲<rt>はんい</rt></ruby>で<ruby>消す<rt>けす</rt></ruby><ruby>活動<rt>かつどう</rt></ruby>」を<ruby>表す<rt>あらわす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>はどれですか。",
     "Which term means “Safe efforts to put out a fire in its earliest stage”?"
    ],
    [
     "<ruby>初期<rt>しょき</rt></ruby><ruby>消火<rt>しょうか</rt></ruby>",
     "Initial fire suppression"
    ],
    [
     "<ruby>火災<rt>かさい</rt></ruby>",
     "Fire"
    ],
    [
     "<ruby>非常<rt>ひじょう</rt></ruby><ruby>階段<rt>かいだん</rt></ruby>",
     "Emergency stairs"
    ],
    [
     "<ruby>初期<rt>しょき</rt></ruby><ruby>消火<rt>しょうか</rt></ruby>は「<ruby>火<rt>ひ</rt></ruby>が<ruby>小さい<rt>ちいさい</rt></ruby><ruby>段階<rt>だんかい</rt></ruby>で<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>範囲<rt>はんい</rt></ruby>で<ruby>消す<rt>けす</rt></ruby><ruby>活動<rt>かつどう</rt></ruby>」という<ruby>意味<rt>いみ</rt></ruby>です。",
     "Initial fire suppression — Safe efforts to put out a fire in its earliest stage."
    ]
   ]
  ],
  "base": 9,
  "terms": 18
 },
 {
  "title": [
   "<ruby>模擬<rt>もぎ</rt></ruby><ruby>試験<rt>しけん</rt></ruby>",
   "Mock exam"
  ],
  "v": [],
  "q": [
   [
    [
     "<ruby>日帰り<rt>ひがえり</rt></ruby>で<ruby>客室<rt>きゃくしつ</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby>プランはどれですか。",
     "Which plan allows daytime room use without an overnight stay?"
    ],
    [
     "デイユース",
     "Day use"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby>",
     "Multiple nights"
    ],
    [
     "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
     "Overnight with meals"
    ],
    [
     "その<ruby>日<rt>ひ</rt></ruby>のうちに<ruby>帰る<rt>かえる</rt></ruby>プランです。",
     "The guest leaves the same day."
    ]
   ],
   [
    [
     "キャンセル<ruby>料<rt>りょう</rt></ruby>を<ruby>決める<rt>きめる</rt></ruby><ruby>時<rt>とき</rt></ruby>、<ruby>何を<rt>なにを</rt></ruby><ruby>見<rt>み</rt></ruby>ますか。",
     "What determines the cancellation fee?"
    ],
    [
     "<ruby>宿泊約款<rt>しゅくはくやっかん</rt></ruby>の<ruby>規定<rt>きてい</rt></ruby>",
     "Terms of accommodation"
    ],
    [
     "<ruby>天気<rt>てんき</rt></ruby><ruby>予報<rt>よほう</rt></ruby>",
     "Weather forecast"
    ],
    [
     "<ruby>部屋<rt>へや</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>",
     "Room number"
    ],
    [
     "<ruby>施設<rt>しせつ</rt></ruby>のキャンセルポリシーに<ruby>従い<rt>したがい</rt></ruby>ます。",
     "Follow the property’s cancellation policy."
    ]
   ],
   [
    [
     "<ruby>大浴場<rt>だいよくじょう</rt></ruby>の<ruby>案内<rt>あんない</rt></ruby>で<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>情報<rt>じょうほう</rt></ruby>はどれですか。",
     "What should you explain about the public bath?"
    ],
    [
     "<ruby>場所<rt>ばしょ</rt></ruby>と<ruby>利用時間<rt>りようじかん</rt></ruby>",
     "Location and hours"
    ],
    [
     "<ruby>従業<rt>じゅうぎょう</rt></ruby><ruby>員<rt>いん</rt></ruby>の<ruby>住所<rt>じゅうしょ</rt></ruby>",
     "Staff addresses"
    ],
    [
     "<ruby>他<rt>ほか</rt></ruby>の<ruby>利用者<rt>りようしゃ</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>",
     "Other visitors’ names"
    ],
    [
     "<ruby>館内<rt>かんない</rt></ruby>で<ruby>迷わ<rt>まよわ</rt></ruby>ず<ruby>利用<rt>りよう</rt></ruby>できるように<ruby>説明<rt>せつめい</rt></ruby>します。",
     "Give enough information to find and use the facility."
    ]
   ],
   [
    [
     "<ruby>玄関<rt>げんかん</rt></ruby>で<ruby>到着<rt>とうちゃく</rt></ruby>した<ruby>お客様<rt>おきゃくさま</rt></ruby>を<ruby>迎える<rt>むかえる</rt></ruby><ruby>担当<rt>たんとう</rt></ruby>は<ruby>誰<rt>だれ</rt></ruby>ですか。",
     "Who greets arrivals at the main entrance?"
    ],
    [
     "ドアマン",
     "Doorman"
    ],
    [
     "ソムリエ",
     "Sommelier"
    ],
    [
     "ハウスキーパー",
     "Housekeeper"
    ],
    [
     "<ruby>到着<rt>とうちゃく</rt></ruby>した<ruby>方<rt>ほう</rt></ruby>をフロントに<ruby>案内<rt>あんない</rt></ruby>します。",
     "The doorman directs arrivals to reception."
    ]
   ],
   [
    [
     "<ruby>仲居<rt>なかい</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>として<ruby>合う<rt>あう</rt></ruby>ものはどれですか。",
     "What is a ryokan attendant’s duty?"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby>への<ruby>案内<rt>あんない</rt></ruby>と<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>提供<rt>ていきょう</rt></ruby>",
     "Escorting guests and serving meals"
    ],
    [
     "<ruby>航空<rt>こうくう</rt></ruby><ruby>機<rt>き</rt></ruby>の<ruby>整備<rt>せいび</rt></ruby>",
     "Aircraft maintenance"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>単価<rt>たんか</rt></ruby>の<ruby>計算<rt>けいさん</rt></ruby>だけ",
     "Only calculating rates"
    ],
    [
     "<ruby>旅館<rt>りょかん</rt></ruby>で<ruby>お客様<rt>おきゃくさま</rt></ruby>の<ruby>滞在<rt>たいざい</rt></ruby>を<ruby>手伝い<rt>てつだい</rt></ruby>ます。",
     "An attendant supports guests during their stay."
    ]
   ],
   [
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>はいつ<ruby>発行<rt>はっこう</rt></ruby>しますか。",
     "When do you issue a receipt?"
    ],
    [
     "<ruby>支払い<rt>しはらい</rt></ruby>が<ruby>済ん<rt>すん</rt></ruby>だ<ruby>時<rt>とき</rt></ruby>",
     "After payment"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>の<ruby>相談<rt>そうだん</rt></ruby><ruby>中<rt>ちゅう</rt></ruby>",
     "During an inquiry"
    ],
    [
     "<ruby>支払い<rt>しはらい</rt></ruby><ruby>金額<rt>きんがく</rt></ruby>が<ruby>決まる<rt>きまる</rt></ruby><ruby>前<rt>まえ</rt></ruby>",
     "Before the amount is known"
    ],
    [
     "<ruby>領収<rt>りょうしゅう</rt></ruby><ruby>書<rt>しょ</rt></ruby>は<ruby>代金<rt>だいきん</rt></ruby>を<ruby>受け取っ<rt>うけとっ</rt></ruby>た<ruby>証明<rt>しょうめい</rt></ruby>です。",
     "It confirms receipt of payment."
    ]
   ],
   [
    [
     "<ruby>団体<rt>だんたい</rt></ruby>に<ruby>入ら<rt>はいら</rt></ruby>ず、<ruby>自分<rt>じぶん</rt></ruby>で<ruby>旅程<rt>りょてい</rt></ruby>を<ruby>決める<rt>きめる</rt></ruby><ruby>人<rt>ひと</rt></ruby>はどれですか。",
     "Who plans their own itinerary outside a tour group?"
    ],
    [
     "FIT",
     "FIT"
    ],
    [
     "OTA",
     "OTA"
    ],
    [
     "OCC",
     "OCC"
    ],
    [
     "FITは<ruby>個人<rt>こじん</rt></ruby><ruby>旅行<rt>りょこう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>です。",
     "FIT means an independent traveler."
    ]
   ],
   [
    [
     "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>の<ruby>料金<rt>りょうきん</rt></ruby>に<ruby>普通<rt>ふつう</rt></ruby>は<ruby>何が<rt>なにが</rt></ruby><ruby>含ま<rt>ふくま</rt></ruby>れますか。",
     "Which meals are typically included in a two-meal overnight rate?"
    ],
    [
     "<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>朝食<rt>ちょうしょく</rt></ruby>",
     "Dinner and breakfast"
    ],
    [
     "<ruby>昼食<rt>ちゅうしょく</rt></ruby>と<ruby>夕食<rt>ゆうしょく</rt></ruby>",
     "Lunch and dinner"
    ],
    [
     "<ruby>朝食<rt>ちょうしょく</rt></ruby>と<ruby>昼食<rt>ちゅうしょく</rt></ruby>",
     "Breakfast and lunch"
    ],
    [
     "<ruby>旅館<rt>りょかん</rt></ruby>でよく<ruby>使わ<rt>つかわ</rt></ruby>れるプランです。",
     "This is a typical ryokan plan."
    ]
   ],
   [
    [
     "ADRを<ruby>求める<rt>もとめる</rt></ruby><ruby>時<rt>とき</rt></ruby>、<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>売上<rt>うりあげ</rt></ruby>を<ruby>何<rt>なん</rt></ruby>で<ruby>割り<rt>わり</rt></ruby>ますか。",
     "What divides room revenue in the ADR calculation?"
    ],
    [
     "<ruby>売れ<rt>うれ</rt></ruby>た<ruby>室数<rt>しつすう</rt></ruby>",
     "Rooms sold"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>人数<rt>にんずう</rt></ruby>",
     "People staying"
    ],
    [
     "<ruby>空室<rt>くうしつ</rt></ruby><ruby>数<rt>すう</rt></ruby>",
     "Unsold rooms"
    ],
    [
     "<ruby>売れ<rt>うれ</rt></ruby>た<ruby>一室<rt>いっしつ</rt></ruby>あたりの<ruby>平均<rt>へいきん</rt></ruby>です。",
     "It averages revenue per sold room."
    ]
   ],
   [
    [
     "OCCが50％、ADRが8000<ruby>円<rt>えん</rt></ruby>です。RevPARはどれですか。",
     "OCC is 50% and ADR is ¥8,000. What is RevPAR?"
    ],
    [
     "4000<ruby>円<rt>えん</rt></ruby>",
     "¥4,000"
    ],
    [
     "16000<ruby>円<rt>えん</rt></ruby>",
     "¥16,000"
    ],
    [
     "8000<ruby>円<rt>えん</rt></ruby>",
     "¥8,000"
    ],
    [
     "8000に0.5を<ruby>掛け<rt>かけ</rt></ruby>ます。",
     "Multiply 8,000 by 0.5."
    ]
   ],
   [
    [
     "SEOの<ruby>主な<rt>おもな</rt></ruby><ruby>目的<rt>もくてき</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか。",
     "What is the main aim of SEO?"
    ],
    [
     "<ruby>検索<rt>けんさく</rt></ruby><ruby>結果<rt>けっか</rt></ruby>で<ruby>見つけ<rt>みつけ</rt></ruby>やすくする",
     "Improve search visibility"
    ],
    [
     "<ruby>料理<rt>りょうり</rt></ruby>の<ruby>温度<rt>おんど</rt></ruby>を<ruby>保つ<rt>たもつ</rt></ruby>",
     "Keep food warm"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>を<ruby>取り消す<rt>とりけす</rt></ruby>",
     "Cancel bookings"
    ],
    [
     "<ruby>検索<rt>けんさく</rt></ruby>する<ruby>人<rt>ひと</rt></ruby>に<ruby>合う<rt>あう</rt></ruby><ruby>内容<rt>ないよう</rt></ruby>を<ruby>用意<rt>ようい</rt></ruby>します。",
     "Provide relevant content for searchers."
    ]
   ],
   [
    [
     "SNSに<ruby>お客様<rt>おきゃくさま</rt></ruby>の<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>載せる<rt>のせる</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>何が<rt>なにが</rt></ruby><ruby>必要<rt>ひつよう</rt></ruby>ですか。",
     "Before posting a guest photo, what do you need?"
    ],
    [
     "<ruby>本人<rt>ほんにん</rt></ruby>の<ruby>許可<rt>きょか</rt></ruby>",
     "Their permission"
    ],
    [
     "<ruby>部屋<rt>へや</rt></ruby>の<ruby>鍵<rt>かぎ</rt></ruby>",
     "Their room key"
    ],
    [
     "<ruby>売上<rt>うりあげ</rt></ruby>の<ruby>計算<rt>けいさん</rt></ruby>",
     "Revenue calculations"
    ],
    [
     "<ruby>写真<rt>しゃしん</rt></ruby>でもプライバシーを<ruby>守り<rt>まもり</rt></ruby>ます。",
     "Protect privacy when sharing photos."
    ]
   ],
   [
    [
     "<ruby>普通礼<rt>ふつうれい</rt></ruby>の<ruby>角度<rt>かくど</rt></ruby>に<ruby>近い<rt>ちかい</rt></ruby>ものはどれですか。",
     "Which angle is closest to a standard bow?"
    ],
    [
     "30<ruby>度<rt>ど</rt></ruby>",
     "30°"
    ],
    [
     "15<ruby>度<rt>ど</rt></ruby>",
     "15°"
    ],
    [
     "45<ruby>度<rt>ど</rt></ruby>",
     "45°"
    ],
    [
     "お<ruby>迎え<rt>むかえ</rt></ruby>には<ruby>約<rt>やく</rt></ruby>30<ruby>度<rt>ど</rt></ruby>が<ruby>一般<rt>いっぱん</rt></ruby><ruby>的<rt>てき</rt></ruby>です。",
     "A welcome usually calls for about 30°."
    ]
   ],
   [
    [
     "<ruby>同僚<rt>どうりょう</rt></ruby>が「お<ruby>先に<rt>さきに</rt></ruby><ruby>失礼<rt>しつれい</rt></ruby>します」と<ruby>言い<rt>いい</rt></ruby>ました。<ruby>返事<rt>へんじ</rt></ruby>はどれですか。",
     "A colleague says they are leaving for the day. How do you reply?"
    ],
    [
     "お<ruby>疲れ<rt>つかれ</rt></ruby><ruby>様<rt>さま</rt></ruby>でした",
     "Thank you for your work"
    ],
    [
     "いらっしゃいませ",
     "Welcome"
    ],
    [
     "おかえりなさい",
     "Welcome back"
    ],
    [
     "<ruby>仕事<rt>しごと</rt></ruby>を<ruby>終え<rt>おえ</rt></ruby>た<ruby>人<rt>ひと</rt></ruby>をねぎらいます。",
     "Acknowledge the departing colleague’s work."
    ]
   ],
   [
    [
     "<ruby>自分<rt>じぶん</rt></ruby>が<ruby>部屋<rt>へや</rt></ruby>へ<ruby>行く<rt>いく</rt></ruby>ことを<ruby>謙譲<rt>けんじょう</rt></ruby><ruby>語<rt>ご</rt></ruby>で<ruby>伝え<rt>つたえ</rt></ruby>ます。どれですか。",
     "How do you humbly say that you will go to the room?"
    ],
    [
     "お<ruby>部屋<rt>へや</rt></ruby>に<ruby>伺い<rt>うかがい</rt></ruby>ます",
     "I will visit, humble"
    ],
    [
     "お<ruby>部屋<rt>へや</rt></ruby>にいらっしゃいます",
     "Someone goes, respectful"
    ],
    [
     "<ruby>部屋<rt>へや</rt></ruby>に<ruby>行く<rt>いく</rt></ruby>よ",
     "I’ll go, casual"
    ],
    [
     "<ruby>自分<rt>じぶん</rt></ruby>の<ruby>動作<rt>どうさ</rt></ruby>を<ruby>低く<rt>ひくく</rt></ruby>して<ruby>相手<rt>あいて</rt></ruby>に<ruby>敬意<rt>けいい</rt></ruby>を<ruby>表し<rt>あらわし</rt></ruby>ます。",
     "Humble speech lowers your own action to show respect."
    ]
   ],
   [
    [
     "<ruby>地図<rt>ちず</rt></ruby>で<ruby>方向<rt>ほうこう</rt></ruby>を<ruby>示す<rt>しめす</rt></ruby><ruby>時<rt>とき</rt></ruby>の<ruby>手<rt>て</rt></ruby>はどれですか。",
     "How should you gesture over a map?"
    ],
    [
     "<ruby>手のひら<rt>てのひら</rt></ruby>を<ruby>上<rt>うえ</rt></ruby>にして<ruby>四本<rt>よんほん</rt></ruby>の<ruby>指<rt>ゆび</rt></ruby>をそろえる",
     "Palm up with four fingers together"
    ],
    [
     "<ruby>中指<rt>なかゆび</rt></ruby>だけを<ruby>使う<rt>つかう</rt></ruby>",
     "Use only the middle finger"
    ],
    [
     "<ruby>手<rt>て</rt></ruby>を<ruby>握る<rt>にぎる</rt></ruby>",
     "Make a fist"
    ],
    [
     "<ruby>指<rt>ゆび</rt></ruby>をそろえて<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>示し<rt>しめし</rt></ruby>ます。",
     "Use an open hand with fingers together."
    ]
   ],
   [
    [
     "<ruby>電話<rt>でんわ</rt></ruby>を<ruby>受け<rt>うけ</rt></ruby>て<ruby>最初<rt>さいしょ</rt></ruby>にすることはどれですか。",
     "What do you do first when answering a call?"
    ],
    [
     "<ruby>施設<rt>しせつ</rt></ruby><ruby>名<rt>めい</rt></ruby>などを<ruby>名乗る<rt>なのる</rt></ruby>",
     "Identify the property"
    ],
    [
     "<ruby>保留<rt>ほりゅう</rt></ruby>にする",
     "Place on hold"
    ],
    [
     "<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>につなぐ",
     "Transfer it"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>が<ruby>電話<rt>でんわ</rt></ruby><ruby>先<rt>さき</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>できます。",
     "The caller can confirm who answered."
    ]
   ],
   [
    [
     "<ruby>自分<rt>じぶん</rt></ruby>のミスで<ruby>苦情<rt>くじょう</rt></ruby>がありました。<ruby>話<rt>はなし</rt></ruby>を<ruby>聞い<rt>きい</rt></ruby>た<ruby>後<rt>あと</rt></ruby>はどうしますか。",
     "A guest complains about your mistake. After listening, what should you do?"
    ],
    [
     "<ruby>上司<rt>じょうし</rt></ruby>に<ruby>状況<rt>じょうきょう</rt></ruby>を<ruby>伝える<rt>つたえる</rt></ruby>",
     "Inform the supervisor"
    ],
    [
     "<ruby>記録<rt>きろく</rt></ruby>を<ruby>消す<rt>けす</rt></ruby>",
     "Erase the record"
    ],
    [
     "<ruby>一人<rt>ひとり</rt></ruby>で<ruby>補償<rt>ほしょう</rt></ruby>を<ruby>決める<rt>きめる</rt></ruby>",
     "Decide compensation alone"
    ],
    [
     "<ruby>事実<rt>じじつ</rt></ruby>を<ruby>共有<rt>きょうゆう</rt></ruby>し、<ruby>適切<rt>てきせつ</rt></ruby>な<ruby>対応<rt>たいおう</rt></ruby>を<ruby>相談<rt>そうだん</rt></ruby>します。",
     "Share the facts and discuss an appropriate response."
    ]
   ],
   [
    [
     "ウェルカムドリンクはいつ<ruby>出し<rt>だし</rt></ruby>ますか。",
     "When is a welcome drink served?"
    ],
    [
     "お<ruby>迎え<rt>むかえ</rt></ruby>の<ruby>時<rt>とき</rt></ruby>",
     "At the welcome"
    ],
    [
     "<ruby>精算<rt>せいさん</rt></ruby>の<ruby>後<rt>あと</rt></ruby>",
     "After checkout payment"
    ],
    [
     "<ruby>閉店後<rt>へいてんご</rt></ruby>",
     "After closing"
    ],
    [
     "<ruby>最初<rt>さいしょ</rt></ruby>に<ruby>歓迎<rt>かんげい</rt></ruby>の<ruby>気持ち<rt>きもち</rt></ruby>を<ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "It expresses welcome at the start."
    ]
   ],
   [
    [
     "<ruby>飲み物<rt>のみもの</rt></ruby>の<ruby>提供<rt>ていきょう</rt></ruby>で<ruby>正しい<rt>ただしい</rt></ruby>のはどれですか。",
     "Which is correct drink service?"
    ],
    [
     "<ruby>静か<rt>しずか</rt></ruby>にグラスを<ruby>置く<rt>おく</rt></ruby>",
     "Set the glass down quietly"
    ],
    [
     "<ruby>飲み口<rt>のみくち</rt></ruby>を<ruby>握る<rt>にぎる</rt></ruby>",
     "Grip the rim"
    ],
    [
     "テーブルを<ruby>滑ら<rt>すべら</rt></ruby>せる",
     "Slide it across the table"
    ],
    [
     "<ruby>飲み口<rt>のみくち</rt></ruby>に<ruby>触れ<rt>ふれ</rt></ruby>ず<ruby>下<rt>した</rt></ruby>の<ruby>方<rt>ほう</rt></ruby>を<ruby>持ち<rt>もち</rt></ruby>ます。",
     "Hold the lower part away from the rim."
    ]
   ],
   [
    [
     "<ruby>洋食<rt>ようしょく</rt></ruby>のパン<ruby>皿<rt>さら</rt></ruby>はどこですか。",
     "Where is the Western bread plate?"
    ],
    [
     "<ruby>左上<rt>ひだりうえ</rt></ruby>",
     "Upper left"
    ],
    [
     "<ruby>右下<rt>みぎした</rt></ruby>",
     "Lower right"
    ],
    [
     "<ruby>中央<rt>ちゅうおう</rt></ruby>の<ruby>皿<rt>さら</rt></ruby>の<ruby>下<rt>した</rt></ruby>",
     "Under the main plate"
    ],
    [
     "<ruby>上<rt>うえ</rt></ruby>はデザート<ruby>用<rt>よう</rt></ruby>、パン<ruby>皿<rt>さら</rt></ruby>は<ruby>左上<rt>ひだりうえ</rt></ruby>です。",
     "Dessert utensils go above and bread goes upper left."
    ]
   ],
   [
    [
     "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>のおかずはいくつですか。",
     "How many dishes accompany rice and soup in ichiju-sansai?"
    ],
    [
     "<ruby>三つ<rt>みっつ</rt></ruby>",
     "Three"
    ],
    [
     "<ruby>一つ<rt>ひとつ</rt></ruby>",
     "One"
    ],
    [
     "<ruby>五つ<rt>いつつ</rt></ruby>",
     "Five"
    ],
    [
     "<ruby>汁物<rt>しるもの</rt></ruby><ruby>一つ<rt>ひとつ</rt></ruby>とおかず<ruby>三つ<rt>みっつ</rt></ruby>です。",
     "It includes one soup and three dishes."
    ]
   ],
   [
    [
     "ワインを<ruby>選ぶ<rt>えらぶ</rt></ruby><ruby>専門<rt>せんもん</rt></ruby><ruby>家<rt>か</rt></ruby>は<ruby>誰<rt>だれ</rt></ruby>ですか。",
     "Who specializes in choosing wine?"
    ],
    [
     "ソムリエ",
     "Sommelier"
    ],
    [
     "<ruby>仲居<rt>なかい</rt></ruby>",
     "Ryokan attendant"
    ],
    [
     "ドアマン",
     "Doorman"
    ],
    [
     "<ruby>料理<rt>りょうり</rt></ruby>に<ruby>合う<rt>あう</rt></ruby>ワインを<ruby>提案<rt>ていあん</rt></ruby>します。",
     "A sommelier recommends wine pairings."
    ]
   ],
   [
    [
     "<ruby>卓上<rt>たくじょう</rt></ruby>の<ruby>調味<rt>ちょうみ</rt></ruby><ruby>料<rt>りょう</rt></ruby>をまとめたものはどれですか。",
     "What is a set of table condiments called?"
    ],
    [
     "カスターセット",
     "Condiment set"
    ],
    [
     "シルバー",
     "Cutlery"
    ],
    [
     "メインディッシュ",
     "Main course"
    ],
    [
     "<ruby>開店<rt>かいてん</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>中身<rt>なかみ</rt></ruby>や<ruby>清潔<rt>せいけつ</rt></ruby>さを<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Check cleanliness and contents before opening."
    ]
   ],
   [
    [
     "<ruby>火災時<rt>かさいじ</rt></ruby>、119<ruby>番<rt>ばん</rt></ruby>に<ruby>伝える<rt>つたえる</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>はどれですか。",
     "What should you tell 119 about a fire?"
    ],
    [
     "<ruby>住所<rt>じゅうしょ</rt></ruby>と<ruby>火災<rt>かさい</rt></ruby>の<ruby>状況<rt>じょうきょう</rt></ruby>",
     "Address and fire conditions"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>料金<rt>りょうきん</rt></ruby>",
     "Room price"
    ],
    [
     "<ruby>翌月<rt>よくげつ</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby><ruby>数<rt>すう</rt></ruby>",
     "Next month’s bookings"
    ],
    [
     "<ruby>場所<rt>ばしょ</rt></ruby>と<ruby>状況<rt>じょうきょう</rt></ruby>を<ruby>具体<rt>ぐたい</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "Give precise location and incident details."
    ]
   ],
   [
    [
     "<ruby>火<rt>ひ</rt></ruby>の<ruby>近く<rt>ちかく</rt></ruby>に<ruby>置か<rt>おか</rt></ruby>ない<ruby>物<rt>もの</rt></ruby>はどれですか。",
     "What should be kept away from flames?"
    ],
    [
     "<ruby>紙<rt>かみ</rt></ruby>やリネン",
     "Paper and linens"
    ],
    [
     "<ruby>防火<rt>ぼうか</rt></ruby><ruby>用<rt>よう</rt></ruby>の<ruby>砂<rt>すな</rt></ruby>",
     "Firefighting sand"
    ],
    [
     "<ruby>金属<rt>きんぞく</rt></ruby><ruby>製<rt>せい</rt></ruby>の<ruby>鍋<rt>なべ</rt></ruby>",
     "Metal pot"
    ],
    [
     "<ruby>燃え<rt>もえ</rt></ruby>やすい<ruby>物<rt>もの</rt></ruby>を<ruby>離し<rt>はなし</rt></ruby>ます。",
     "Keep flammable materials away."
    ]
   ],
   [
    [
     "<ruby>感染<rt>かんせん</rt></ruby><ruby>症<rt>しょう</rt></ruby>を<ruby>防ぐ<rt>ふせぐ</rt></ruby><ruby>基本<rt>きほん</rt></ruby>はどれですか。",
     "Which is basic infection prevention?"
    ],
    [
     "こまめな<ruby>手洗い<rt>てあらい</rt></ruby>",
     "Frequent handwashing"
    ],
    [
     "<ruby>制服<rt>せいふく</rt></ruby>の<ruby>使い回し<rt>つかいまわし</rt></ruby>",
     "Sharing worn uniforms"
    ],
    [
     "<ruby>香水<rt>こうすい</rt></ruby>の<ruby>使用<rt>しよう</rt></ruby>",
     "Using perfume"
    ],
    [
     "<ruby>手<rt>て</rt></ruby>や<ruby>身だしなみ<rt>みだしなみ</rt></ruby>を<ruby>清潔<rt>せいけつ</rt></ruby>にします。",
     "Keep hands and clothing clean."
    ]
   ],
   [
    [
     "スロープの<ruby>設置<rt>せっち</rt></ruby>を<ruby>希望<rt>きぼう</rt></ruby>されました。どうしますか。",
     "A guest requests a ramp installation. What should you do?"
    ],
    [
     "<ruby>記録<rt>きろく</rt></ruby>して<ruby>施設<rt>しせつ</rt></ruby><ruby>管理<rt>かんり</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>伝える<rt>つたえる</rt></ruby>",
     "Record and inform management"
    ],
    [
     "そのまま<ruby>忘れる<rt>わすれる</rt></ruby>",
     "Forget it"
    ],
    [
     "<ruby>明日<rt>あす</rt></ruby>の<ruby>完成<rt>かんせい</rt></ruby>を<ruby>約束<rt>やくそく</rt></ruby>する",
     "Promise completion tomorrow"
    ],
    [
     "<ruby>要望<rt>ようぼう</rt></ruby>を<ruby>改善<rt>かいぜん</rt></ruby>につなげます。",
     "Use feedback to improve facilities."
    ]
   ],
   [
    [
     "ごみを<ruby>減らす<rt>へらす</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>はどれですか。",
     "How can a hotel reduce waste?"
    ],
    [
     "<ruby>不要<rt>ふよう</rt></ruby>な<ruby>印刷<rt>いんさつ</rt></ruby>を<ruby>減らす<rt>へらす</rt></ruby>",
     "Reduce unnecessary printing"
    ],
    [
     "<ruby>毎回<rt>まいかい</rt></ruby><ruby>新しい<rt>あたらしい</rt></ruby><ruby>紙<rt>かみ</rt></ruby>を<ruby>捨てる<rt>すてる</rt></ruby>",
     "Discard new paper each time"
    ],
    [
     "<ruby>分別<rt>ぶんべつ</rt></ruby>をやめる",
     "Stop sorting"
    ],
    [
     "<ruby>紙<rt>かみ</rt></ruby>の<ruby>節約<rt>せつやく</rt></ruby>と<ruby>再<rt>さい</rt></ruby><ruby>利用<rt>りよう</rt></ruby>を<ruby>進め<rt>すすめ</rt></ruby>ます。",
     "Save and reuse paper."
    ]
   ],
   [
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>者<rt>しゃ</rt></ruby><ruby>以外<rt>いがい</rt></ruby>から<ruby>部屋<rt>へや</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>を<ruby>聞か<rt>きか</rt></ruby>れました。どうしますか。",
     "An outsider asks for a guest’s room number. What should you do?"
    ],
    [
     "<ruby>無断<rt>むだん</rt></ruby>で<ruby>教え<rt>おしえ</rt></ruby>ない",
     "Do not disclose without permission"
    ],
    [
     "すぐ<ruby>教える<rt>おしえる</rt></ruby>",
     "Tell them immediately"
    ],
    [
     "<ruby>名簿<rt>めいぼ</rt></ruby>を<ruby>見せる<rt>みせる</rt></ruby>",
     "Show the register"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>は<ruby>適切<rt>てきせつ</rt></ruby>に<ruby>管理<rt>かんり</rt></ruby>します。",
     "Keep stay information confidential."
    ]
   ],
   [
    [
     "<ruby>明細<rt>めいさい</rt></ruby>には<ruby>室料<rt>しつりょう</rt></ruby>8000<ruby>円<rt>えん</rt></ruby>、<ruby>朝食<rt>ちょうしょく</rt></ruby>1000<ruby>円<rt>えん</rt></ruby>、<ruby>飲料<rt>いんりょう</rt></ruby>600<ruby>円<rt>えん</rt></ruby>。<ruby>朝食<rt>ちょうしょく</rt></ruby>は<ruby>室料<rt>しつりょう</rt></ruby>に<ruby>含ま<rt>ふくま</rt></ruby>れています。<ruby>他<rt>ほか</rt></ruby>の<ruby>費用<rt>ひよう</rt></ruby>はありません。<ruby>正しい<rt>ただしい</rt></ruby><ruby>請求<rt>せいきゅう</rt></ruby><ruby>額<rt>がく</rt></ruby>はどれですか。",
     "Bill: room ¥8,000, breakfast ¥1,000, drinks ¥600. Breakfast is included in the room rate. No other fees. What is due?"
    ],
    [
     "8600<ruby>円<rt>えん</rt></ruby>",
     "¥8,600"
    ],
    [
     "9600<ruby>円<rt>えん</rt></ruby>",
     "¥9,600"
    ],
    [
     "9000<ruby>円<rt>えん</rt></ruby>",
     "¥9,000"
    ],
    [
     "<ruby>朝食<rt>ちょうしょく</rt></ruby>を<ruby>二<rt>に</rt></ruby><ruby>度<rt>ど</rt></ruby><ruby>足さ<rt>たさ</rt></ruby>ず、<ruby>飲料<rt>いんりょう</rt></ruby>だけを<ruby>足し<rt>たし</rt></ruby>ます。",
     "Add drinks only to avoid charging twice."
    ]
   ],
   [
    [
     "<ruby>昨日<rt>きのう</rt></ruby>は40<ruby>室<rt>しつ</rt></ruby><ruby>中<rt>ちゅう</rt></ruby>30<ruby>室<rt>しつ</rt></ruby>、<ruby>今日<rt>きょう</rt></ruby>は50<ruby>室<rt>しつ</rt></ruby><ruby>中<rt>ちゅう</rt></ruby>35<ruby>室<rt>しつ</rt></ruby>が<ruby>売れ<rt>うれ</rt></ruby>ました。<ruby>稼働<rt>かどう</rt></ruby><ruby>率<rt>りつ</rt></ruby>が<ruby>高い<rt>たかい</rt></ruby>のはいつですか。",
     "Yesterday 30 of 40 rooms sold. Today 35 of 50 sold. Which had higher occupancy?"
    ],
    [
     "<ruby>昨日<rt>きのう</rt></ruby>",
     "Yesterday"
    ],
    [
     "<ruby>今日<rt>きょう</rt></ruby>",
     "Today"
    ],
    [
     "<ruby>同じ<rt>おなじ</rt></ruby>",
     "Same"
    ],
    [
     "<ruby>昨日<rt>きのう</rt></ruby>は75％、<ruby>今日<rt>きょう</rt></ruby>は70％です。",
     "Yesterday was 75% and today 70%."
    ]
   ],
   [
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>大きな<rt>おおきな</rt></ruby><ruby>荷物<rt>にもつ</rt></ruby>を<ruby>持っ<rt>もっ</rt></ruby>てエレベーターを<ruby>待っ<rt>まっ</rt></ruby>ています。あなたも<ruby>使い<rt>つかい</rt></ruby>ます。どうしますか。",
     "A guest with large bags is waiting for the elevator you need. What do you do?"
    ],
    [
     "<ruby>先に<rt>さきに</rt></ruby><ruby>案内<rt>あんない</rt></ruby>し、<ruby>手伝い<rt>てつだい</rt></ruby>を<ruby>申し出る<rt>もうしでる</rt></ruby>",
     "Let them go first and offer help"
    ],
    [
     "<ruby>先に<rt>さきに</rt></ruby><ruby>一人<rt>ひとり</rt></ruby>で<ruby>乗る<rt>のる</rt></ruby>",
     "Ride alone first"
    ],
    [
     "<ruby>無言<rt>むごん</rt></ruby>で<ruby>荷物<rt>にもつ</rt></ruby>を<ruby>取る<rt>とる</rt></ruby>",
     "Take the bags silently"
    ],
    [
     "<ruby>お客様<rt>おきゃくさま</rt></ruby>を<ruby>優先<rt>ゆうせん</rt></ruby>し、<ruby>希望<rt>きぼう</rt></ruby>を<ruby>聞い<rt>きい</rt></ruby>て<ruby>手伝い<rt>てつだい</rt></ruby>ます。",
     "Give guests priority and ask before helping."
    ]
   ],
   [
    [
     "<ruby>乳<rt>にゅう</rt></ruby>アレルギーの<ruby>お客様<rt>おきゃくさま</rt></ruby>です。スープに<ruby>牛乳<rt>ぎゅうにゅう</rt></ruby>はありませんが、バターを<ruby>使っ<rt>つかっ</rt></ruby>ています。どうしますか。",
     "A guest has a milk allergy. The soup contains butter but no liquid milk. What do you do?"
    ],
    [
     "<ruby>提供<rt>ていきょう</rt></ruby>せず、<ruby>乳<rt>にゅう</rt></ruby><ruby>成分<rt>せいぶん</rt></ruby>を<ruby>説明<rt>せつめい</rt></ruby>する",
     "Hold it and explain the dairy ingredient"
    ],
    [
     "<ruby>温め直し<rt>あたためなおし</rt></ruby>て<ruby>出す<rt>だす</rt></ruby>",
     "Reheat and serve"
    ],
    [
     "<ruby>少量<rt>しょうりょう</rt></ruby>なら<ruby>出す<rt>だす</rt></ruby>",
     "Serve a small portion"
    ],
    [
     "バターも<ruby>乳製<rt>にゅうせい</rt></ruby><ruby>品<rt>ひん</rt></ruby>です。<ruby>調理場<rt>ちょうりば</rt></ruby>と<ruby>代わり<rt>かわり</rt></ruby>の<ruby>料理<rt>りょうり</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Butter is dairy. Check alternatives with the kitchen."
    ]
   ],
   [
    [
     "テーブルの<ruby>左<rt>ひだり</rt></ruby>にナイフ、<ruby>右<rt>みぎ</rt></ruby>にフォーク、<ruby>上<rt>うえ</rt></ruby>にデザート<ruby>用<rt>よう</rt></ruby>のスプーンがあります。<ruby>何を<rt>なにを</rt></ruby><ruby>直し<rt>なおし</rt></ruby>ますか。",
     "A knife is on the left, fork on the right and dessert spoon above. What needs correcting?"
    ],
    [
     "ナイフとフォークを<ruby>入れ替える<rt>いれかえる</rt></ruby>",
     "Swap knife and fork"
    ],
    [
     "スプーンだけ<ruby>下<rt>した</rt></ruby>に<ruby>移す<rt>うつす</rt></ruby>",
     "Move only the spoon below"
    ],
    [
     "そのままにする",
     "Leave as is"
    ],
    [
     "ナイフは<ruby>右<rt>みぎ</rt></ruby>、フォークは<ruby>左<rt>ひだり</rt></ruby>です。",
     "Knife right, fork left."
    ]
   ],
   [
    [
     "ロビーの<ruby>床<rt>ゆか</rt></ruby>に<ruby>水<rt>みず</rt></ruby>がこぼれました。<ruby>お客様<rt>おきゃくさま</rt></ruby>が<ruby>近づい<rt>ちかづい</rt></ruby>ています。<ruby>何を<rt>なにを</rt></ruby>しますか。",
     "Water has spilled in the lobby. A guest is approaching. What do you do?"
    ],
    [
     "<ruby>声<rt>こえ</rt></ruby>をかけて<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>道<rt>みち</rt></ruby>へ<ruby>案内<rt>あんない</rt></ruby>し、<ruby>水<rt>みず</rt></ruby>を<ruby>拭く<rt>ふく</rt></ruby>",
     "Warn them, guide them around and dry the floor"
    ],
    [
     "<ruby>閉店<rt>へいてん</rt></ruby>まで<ruby>待つ<rt>まつ</rt></ruby>",
     "Wait until closing"
    ],
    [
     "<ruby>紙<rt>かみ</rt></ruby>で<ruby>隠す<rt>かくす</rt></ruby>",
     "Cover with paper"
    ],
    [
     "<ruby>転倒<rt>てんとう</rt></ruby>を<ruby>防ぐ<rt>ふせぐ</rt></ruby>ため、<ruby>危険<rt>きけん</rt></ruby>を<ruby>知ら<rt>しら</rt></ruby>せてすぐに<ruby>清掃<rt>せいそう</rt></ruby>します。",
     "Warn people and clean promptly to prevent falls."
    ]
   ],
   [
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>後<rt>あと</rt></ruby>に<ruby>変更<rt>へんこう</rt></ruby>を<ruby>知ら<rt>しら</rt></ruby>せるために<ruby>必要<rt>ひつよう</rt></ruby>な<ruby>情報<rt>じょうほう</rt></ruby>は？",
     "What lets the hotel notify a guest of changes?"
    ],
    [
     "<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>",
     "Contact details"
    ],
    [
     "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>",
     "Stay date"
    ],
    [
     "<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>",
     "Transport"
    ],
    [
     "<ruby>電話番号<rt>でんわばんごう</rt></ruby>やメールアドレスを<ruby>使い<rt>つかい</rt></ruby>ます。",
     "Use a telephone number or email."
    ]
   ],
   [
    [
     "<ruby>空室<rt>くうしつ</rt></ruby>を<ruby>調べる<rt>しらべる</rt></ruby>ために<ruby>最初<rt>さいしょ</rt></ruby>にカレンダーで<ruby>見る<rt>みる</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>は？",
     "What do you locate on the calendar for an availability check?"
    ],
    [
     "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>",
     "Stay date"
    ],
    [
     "<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>",
     "Transport"
    ],
    [
     "<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>",
     "Contact details"
    ],
    [
     "<ruby>泊まり<rt>とまり</rt></ruby>たい<ruby>日<rt>ひ</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Check when they want to stay."
    ]
   ],
   [
    [
     "「バスで<ruby>行き<rt>いき</rt></ruby>ます」は<ruby>何について<rt>なにについて</rt></ruby>の<ruby>答え<rt>こたえ</rt></ruby>ですか。",
     "Which booking field does “We’ll come by bus” answer?"
    ],
    [
     "<ruby>交通<rt>こうつう</rt></ruby><ruby>手段<rt>しゅだん</rt></ruby>",
     "Transport"
    ],
    [
     "<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>",
     "Contact details"
    ],
    [
     "<ruby>宿泊日<rt>しゅくはくび</rt></ruby>",
     "Stay date"
    ],
    [
     "<ruby>到着<rt>とうちゃく</rt></ruby>までの<ruby>移動<rt>いどう</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>です。",
     "It describes how they will travel."
    ]
   ],
   [
    [
     "<ruby>受付<rt>うけつけ</rt></ruby>で<ruby>予約<rt>よやく</rt></ruby><ruby>表<rt>ひょう</rt></ruby>と<ruby>口頭<rt>こうとう</rt></ruby>で<ruby>聞い<rt>きい</rt></ruby>た<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>人数<rt>にんずう</rt></ruby>を<ruby>比べる<rt>くらべる</rt></ruby><ruby>目的<rt>もくてき</rt></ruby>は？",
     "Why compare the registered party size with the guest’s answer?"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>",
     "Booking verification"
    ],
    [
     "<ruby>館内<rt>かんない</rt></ruby><ruby>案内<rt>あんない</rt></ruby>",
     "Facility guidance"
    ],
    [
     "<ruby>個人<rt>こじん</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>の<ruby>管理<rt>かんり</rt></ruby>",
     "Personal data management"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>内容<rt>ないよう</rt></ruby>の<ruby>違い<rt>ちがい</rt></ruby>を<ruby>見つけ<rt>みつけ</rt></ruby>ます。",
     "Identify mismatches in the booking."
    ]
   ],
   [
    [
     "<ruby>受付<rt>うけつけ</rt></ruby>で<ruby>非常口<rt>ひじょうぐち</rt></ruby>や<ruby>浴場<rt>よくじょう</rt></ruby>までの<ruby>道順<rt>みちじゅん</rt></ruby>を<ruby>示す<rt>しめす</rt></ruby><ruby>仕事<rt>しごと</rt></ruby>は？",
     "Which task includes showing the way to exits and baths?"
    ],
    [
     "<ruby>館内<rt>かんない</rt></ruby><ruby>案内<rt>あんない</rt></ruby>",
     "Facility guidance"
    ],
    [
     "<ruby>個人<rt>こじん</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>の<ruby>管理<rt>かんり</rt></ruby>",
     "Personal data management"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>",
     "Booking verification"
    ],
    [
     "<ruby>安全<rt>あんぜん</rt></ruby>で<ruby>快適<rt>かいてき</rt></ruby>な<ruby>滞在<rt>たいざい</rt></ruby>を<ruby>助け<rt>たすけ</rt></ruby>ます。",
     "Help guests move around safely and comfortably."
    ]
   ],
   [
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>者<rt>しゃ</rt></ruby><ruby>名簿<rt>めいぼ</rt></ruby>を<ruby>他<rt>ほか</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>に<ruby>見せ<rt>みせ</rt></ruby>ない<ruby>理由<rt>りゆう</rt></ruby>は？",
     "Why shield the register from other visitors?"
    ],
    [
     "<ruby>個人<rt>こじん</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>の<ruby>管理<rt>かんり</rt></ruby>",
     "Personal data management"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>",
     "Booking verification"
    ],
    [
     "<ruby>館内<rt>かんない</rt></ruby><ruby>案内<rt>あんない</rt></ruby>",
     "Facility guidance"
    ],
    [
     "<ruby>氏名<rt>しめい</rt></ruby>や<ruby>住所<rt>じゅうしょ</rt></ruby>を<ruby>守り<rt>まもり</rt></ruby>ます。",
     "Protect names and addresses."
    ]
   ],
   [
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby>を<ruby>保証<rt>ほしょう</rt></ruby>するため、<ruby>到着<rt>とうちゃく</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>預かる<rt>あずかる</rt></ruby><ruby>金額<rt>きんがく</rt></ruby>は？",
     "What sum is held before arrival to secure a stay?"
    ],
    [
     "デポジット",
     "Deposit"
    ],
    [
     "<ruby>手数料<rt>てすうりょう</rt></ruby>",
     "Commission"
    ],
    [
     "<ruby>特典<rt>とくてん</rt></ruby>",
     "Perk"
    ],
    [
     "<ruby>利用<rt>りよう</rt></ruby>を<ruby>保証<rt>ほしょう</rt></ruby>する<ruby>預り金<rt>あずかりきん</rt></ruby>です。",
     "The hotel holds it as a guarantee."
    ]
   ],
   [
    [
     "<ruby>宿<rt>やど</rt></ruby>が<ruby>予約<rt>よやく</rt></ruby>サイトに<ruby>販売<rt>はんばい</rt></ruby><ruby>額<rt>がく</rt></ruby>の<ruby>一部<rt>いちぶ</rt></ruby>を<ruby>払い<rt>はらい</rt></ruby>ます。この<ruby>費用<rt>ひよう</rt></ruby>は？",
     "What does a hotel pay a booking site as a share of sales?"
    ],
    [
     "<ruby>手数料<rt>てすうりょう</rt></ruby>",
     "Commission"
    ],
    [
     "<ruby>特典<rt>とくてん</rt></ruby>",
     "Perk"
    ],
    [
     "デポジット",
     "Deposit"
    ],
    [
     "<ruby>仲介<rt>ちゅうかい</rt></ruby>に<ruby>対する<rt>たいする</rt></ruby><ruby>支払い<rt>しはらい</rt></ruby>です。",
     "It pays for intermediary services."
    ]
   ],
   [
    [
     "<ruby>早く<rt>はやく</rt></ruby><ruby>予約<rt>よやく</rt></ruby>した<ruby>人<rt>ひと</rt></ruby>だけが<ruby>無料<rt>むりょう</rt></ruby>で<ruby>受け取る<rt>うけとる</rt></ruby>お<ruby>土産<rt>みやげ</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか。",
     "How would you classify a free gift for early bookers?"
    ],
    [
     "<ruby>特典<rt>とくてん</rt></ruby>",
     "Perk"
    ],
    [
     "デポジット",
     "Deposit"
    ],
    [
     "<ruby>手数料<rt>てすうりょう</rt></ruby>",
     "Commission"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>の<ruby>条件<rt>じょうけん</rt></ruby>に<ruby>付く<rt>つく</rt></ruby>サービスです。",
     "It is a benefit tied to booking terms."
    ]
   ],
   [
    [
     "<ruby>自社<rt>じしゃ</rt></ruby>のドメインで<ruby>部屋<rt>へや</rt></ruby>の<ruby>設備<rt>せつび</rt></ruby>、<ruby>地図<rt>ちず</rt></ruby>、<ruby>予約<rt>よやく</rt></ruby><ruby>画面<rt>がめん</rt></ruby>をまとめる<ruby>場所<rt>ばしょ</rt></ruby>は？",
     "Where do room details, maps and booking pages sit on the hotel’s own domain?"
    ],
    [
     "<ruby>公式<rt>こうしき</rt></ruby>サイト",
     "Hotel website"
    ],
    [
     "SNS",
     "Social media"
    ],
    [
     "アンケート",
     "Survey"
    ],
    [
     "<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>予約<rt>よやく</rt></ruby>の<ruby>入口<rt>いりぐち</rt></ruby>になります。",
     "It serves as a direct booking channel."
    ]
   ],
   [
    [
     "フォロワーが<ruby>写真<rt>しゃしん</rt></ruby>に「いいね」を<ruby>付け<rt>つけ</rt></ruby>て<ruby>交流<rt>こうりゅう</rt></ruby>する<ruby>場所<rt>ばしょ</rt></ruby>は？",
     "Where can followers interact by liking photos?"
    ],
    [
     "SNS",
     "Social media"
    ],
    [
     "アンケート",
     "Survey"
    ],
    [
     "<ruby>公式<rt>こうしき</rt></ruby>サイト",
     "Hotel website"
    ],
    [
     "<ruby>投稿<rt>とうこう</rt></ruby>を<ruby>通じ<rt>つうじ</rt></ruby>て<ruby>交流<rt>こうりゅう</rt></ruby>します。",
     "Engagement happens through posts."
    ]
   ],
   [
    [
     "<ruby>全員<rt>ぜんいん</rt></ruby>に<ruby>同じ<rt>おなじ</rt></ruby><ruby>質問<rt>しつもん</rt></ruby>をして<ruby>清掃<rt>せいそう</rt></ruby>の<ruby>満足<rt>まんぞく</rt></ruby><ruby>度<rt>ど</rt></ruby>を<ruby>五<rt>ご</rt></ruby><ruby>段階<rt>だんかい</rt></ruby>で<ruby>集める<rt>あつめる</rt></ruby><ruby>方法<rt>ほうほう</rt></ruby>は？",
     "How can you ask everyone the same question about cleanliness on a five-point scale?"
    ],
    [
     "アンケート",
     "Survey"
    ],
    [
     "<ruby>公式<rt>こうしき</rt></ruby>サイト",
     "Hotel website"
    ],
    [
     "SNS",
     "Social media"
    ],
    [
     "<ruby>回答<rt>かいとう</rt></ruby>を<ruby>比べ<rt>くらべ</rt></ruby>て<ruby>改善<rt>かいぜん</rt></ruby>します。",
     "Compare standardized responses to improve service."
    ]
   ],
   [
    [
     "<ruby>会釈<rt>えしゃく</rt></ruby>に<ruby>一番<rt>いちばん</rt></ruby><ruby>近い<rt>ちかい</rt></ruby><ruby>角度<rt>かくど</rt></ruby>は？",
     "What angle is closest to an eshaku?"
    ],
    [
     "15<ruby>度<rt>ど</rt></ruby>",
     "15°"
    ],
    [
     "30<ruby>度<rt>ど</rt></ruby>",
     "30°"
    ],
    [
     "45<ruby>度<rt>ど</rt></ruby>",
     "45°"
    ],
    [
     "<ruby>すれ違う<rt>すれちがう</rt></ruby><ruby>時<rt>とき</rt></ruby>の<ruby>浅い<rt>あさい</rt></ruby>おじぎです。",
     "Use a shallow bow when passing."
    ]
   ],
   [
    [
     "<ruby>一般<rt>いっぱん</rt></ruby><ruby>的<rt>てき</rt></ruby>なお<ruby>迎え<rt>むかえ</rt></ruby>の<ruby>敬礼<rt>けいれい</rt></ruby>は<ruby>何度<rt>なんど</rt></ruby>ですか。",
     "How deep is the usual welcoming bow?"
    ],
    [
     "30<ruby>度<rt>ど</rt></ruby>",
     "30°"
    ],
    [
     "45<ruby>度<rt>ど</rt></ruby>",
     "45°"
    ],
    [
     "15<ruby>度<rt>ど</rt></ruby>",
     "15°"
    ],
    [
     "<ruby>会釈<rt>えしゃく</rt></ruby>より<ruby>深い<rt>ぶかい</rt></ruby><ruby>普通礼<rt>ふつうれい</rt></ruby>です。",
     "The standard bow is deeper than a nod."
    ]
   ],
   [
    [
     "<ruby>最敬礼<rt>さいけいれい</rt></ruby>で<ruby>体<rt>からだ</rt></ruby>を<ruby>前<rt>まえ</rt></ruby>に<ruby>倒す<rt>たおす</rt></ruby><ruby>角度<rt>かくど</rt></ruby>は？",
     "How far forward do you bend for saikeirei?"
    ],
    [
     "45<ruby>度<rt>ど</rt></ruby>",
     "45°"
    ],
    [
     "15<ruby>度<rt>ど</rt></ruby>",
     "15°"
    ],
    [
     "30<ruby>度<rt>ど</rt></ruby>",
     "30°"
    ],
    [
     "おわびなどに<ruby>使う<rt>つかう</rt></ruby><ruby>深い<rt>ふかい</rt></ruby><ruby>礼<rt>れい</rt></ruby>です。",
     "This deep bow suits an apology."
    ]
   ],
   [
    [
     "「<ruby>お客様<rt>おきゃくさま</rt></ruby>がロビーへ<ruby>行く<rt>いく</rt></ruby>」の<ruby>尊敬<rt>そんけい</rt></ruby><ruby>語<rt>ご</rt></ruby>は？",
     "Honor the guest’s action of going to the lobby. Which option fits?"
    ],
    [
     "いらっしゃる",
     "Go or come respectfully"
    ],
    [
     "<ruby>参る<rt>まいる</rt></ruby>",
     "Go or come humbly"
    ],
    [
     "<ruby>行き<rt>いき</rt></ruby>ます",
     "Go politely"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>の<ruby>動作<rt>どうさ</rt></ruby>を<ruby>高め<rt>たかめ</rt></ruby>ます。",
     "Elevate the guest’s action."
    ]
   ],
   [
    [
     "「<ruby>私<rt>わたくし</rt></ruby>がすぐ<ruby>行く<rt>いく</rt></ruby>」の「<ruby>行く<rt>いく</rt></ruby>」を<ruby>謙譲<rt>けんじょう</rt></ruby><ruby>語<rt>ご</rt></ruby>にすると？",
     "Which humble verb replaces go when you go immediately?"
    ],
    [
     "<ruby>参る<rt>まいる</rt></ruby>",
     "Go or come humbly"
    ],
    [
     "<ruby>行き<rt>いき</rt></ruby>ます",
     "Go politely"
    ],
    [
     "いらっしゃる",
     "Go or come respectfully"
    ],
    [
     "<ruby>自分<rt>じぶん</rt></ruby>の<ruby>動作<rt>どうさ</rt></ruby>に<ruby>使い<rt>つかい</rt></ruby>ます。",
     "Use this for your own action."
    ]
   ],
   [
    [
     "「<ruby>行く<rt>いく</rt></ruby>」に「ます」を<ruby>付け<rt>つけ</rt></ruby>た<ruby>形<rt>かたち</rt></ruby>は？",
     "Which is the masu form of iku?"
    ],
    [
     "<ruby>行き<rt>いき</rt></ruby>ます",
     "Go politely"
    ],
    [
     "いらっしゃる",
     "Go or come respectfully"
    ],
    [
     "<ruby>参る<rt>まいる</rt></ruby>",
     "Go or come humbly"
    ],
    [
     "<ruby>丁寧<rt>ていねい</rt></ruby>な<ruby>言い<rt>いい</rt></ruby><ruby>方<rt>かた</rt></ruby>です。",
     "This uses a polite ending."
    ]
   ],
   [
    [
     "<ruby>勤務<rt>きんむ</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>靴<rt>くつ</rt></ruby>の<ruby>汚れ<rt>よごれ</rt></ruby>や<ruby>制服<rt>せいふく</rt></ruby>のしわを<ruby>調べ<rt>しらべ</rt></ruby>ます。<ruby>何<rt>なん</rt></ruby>の<ruby>確認<rt>かくにん</rt></ruby>ですか。",
     "What are you checking when inspecting shoes and uniform before work?"
    ],
    [
     "<ruby>身だしなみ<rt>みだしなみ</rt></ruby>",
     "Grooming"
    ],
    [
     "<ruby>配膳<rt>はいぜん</rt></ruby>",
     "Table service"
    ],
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>",
     "Order confirmation"
    ],
    [
     "<ruby>清潔<rt>せいけつ</rt></ruby>な<ruby>印象<rt>いんしょう</rt></ruby>を<ruby>作り<rt>つくり</rt></ruby>ます。",
     "A neat appearance communicates cleanliness."
    ]
   ],
   [
    [
     "<ruby>料理<rt>りょうり</rt></ruby>を<ruby>お客様<rt>おきゃくさま</rt></ruby>の<ruby>正面<rt>しょうめん</rt></ruby>に<ruby>向け<rt>むけ</rt></ruby>て<ruby>並べ<rt>ならべ</rt></ruby>ます。どの<ruby>作業<rt>さぎょう</rt></ruby>ですか。",
     "What task involves placing dishes facing the guest?"
    ],
    [
     "<ruby>配膳<rt>はいぜん</rt></ruby>",
     "Table service"
    ],
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>",
     "Order confirmation"
    ],
    [
     "<ruby>身だしなみ<rt>みだしなみ</rt></ruby>",
     "Grooming"
    ],
    [
     "<ruby>美しく<rt>うつくしく</rt></ruby><ruby>見える<rt>みえる</rt></ruby><ruby>向き<rt>むき</rt></ruby>で<ruby>出し<rt>だし</rt></ruby>ます。",
     "Present dishes from their best angle."
    ]
   ],
   [
    [
     "「<ruby>紅茶<rt>こうちゃ</rt></ruby>は<ruby>二つ<rt>ふたつ</rt></ruby>でよろしいですか」と<ruby>聞く<rt>きく</rt></ruby><ruby>目的<rt>もくてき</rt></ruby>は？",
     "Why ask if two teas are correct?"
    ],
    [
     "<ruby>注文<rt>ちゅうもん</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>",
     "Order confirmation"
    ],
    [
     "<ruby>身だしなみ<rt>みだしなみ</rt></ruby>",
     "Grooming"
    ],
    [
     "<ruby>配膳<rt>はいぜん</rt></ruby>",
     "Table service"
    ],
    [
     "<ruby>聞き<rt>きき</rt></ruby><ruby>間違い<rt>まちがい</rt></ruby>を<ruby>防ぎ<rt>ふせぎ</rt></ruby>ます。",
     "Prevent order errors."
    ]
   ],
   [
    [
     "<ruby>村<rt>むら</rt></ruby>で<ruby>育て<rt>そだて</rt></ruby>た<ruby>野菜<rt>やさい</rt></ruby>を<ruby>同じ<rt>おなじ</rt></ruby><ruby>村<rt>むら</rt></ruby>の<ruby>旅館<rt>りょかん</rt></ruby>が<ruby>使う<rt>つかう</rt></ruby><ruby>取り組み<rt>とりくみ</rt></ruby>は？",
     "How do you describe a village inn using vegetables from its village?"
    ],
    [
     "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>",
     "Local sourcing and use"
    ],
    [
     "<ruby>旬<rt>しゅん</rt></ruby>",
     "Peak season"
    ],
    [
     "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>",
     "One soup and three dishes"
    ],
    [
     "<ruby>生産<rt>せいさん</rt></ruby><ruby>地<rt>ち</rt></ruby>で<ruby>消費<rt>しょうひ</rt></ruby>します。",
     "Consume products locally."
    ]
   ],
   [
    [
     "<ruby>魚<rt>さかな</rt></ruby>の<ruby>味<rt>あじ</rt></ruby>が<ruby>一番<rt>いちばん</rt></ruby><ruby>良い<rt>よい</rt></ruby><ruby>時期<rt>じき</rt></ruby>を<ruby>示す<rt>しめす</rt></ruby><ruby>言葉<rt>ことば</rt></ruby>は？",
     "Which word describes the best time of year for a fish?"
    ],
    [
     "<ruby>旬<rt>しゅん</rt></ruby>",
     "Peak season"
    ],
    [
     "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>",
     "One soup and three dishes"
    ],
    [
     "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>",
     "Local sourcing and use"
    ],
    [
     "<ruby>季節<rt>きせつ</rt></ruby>のおいしさを<ruby>生かし<rt>いかし</rt></ruby>ます。",
     "Take advantage of seasonal flavor."
    ]
   ],
   [
    [
     "<ruby>汁物<rt>しるもの</rt></ruby>と<ruby>主菜<rt>しゅさい</rt></ruby><ruby>一つ<rt>ひとつ</rt></ruby>、<ruby>副菜<rt>ふくさい</rt></ruby><ruby>二つ<rt>ふたつ</rt></ruby>を<ruby>ご飯<rt>ごはん</rt></ruby>に<ruby>合わせる<rt>あわせる</rt></ruby><ruby>形<rt>かたち</rt></ruby>は？",
     "Rice is served with soup, one main and two sides. Which meal pattern fits?"
    ],
    [
     "<ruby>一汁三菜<rt>いちじゅうさんさい</rt></ruby>",
     "One soup and three dishes"
    ],
    [
     "<ruby>地産地消<rt>ちさんちしょう</rt></ruby>",
     "Local sourcing and use"
    ],
    [
     "<ruby>旬<rt>しゅん</rt></ruby>",
     "Peak season"
    ],
    [
     "<ruby>主菜<rt>しゅさい</rt></ruby>と<ruby>副菜<rt>ふくさい</rt></ruby>で<ruby>三菜<rt>さんさい</rt></ruby>です。",
     "The main and sides total three dishes."
    ]
   ],
   [
    [
     "<ruby>救急<rt>きゅうきゅう</rt></ruby><ruby>車<rt>しゃ</rt></ruby>を<ruby>呼ぶ<rt>よぶ</rt></ruby>ために<ruby>住所<rt>じゅうしょ</rt></ruby>と<ruby>症状<rt>しょうじょう</rt></ruby>を<ruby>消防<rt>しょうぼう</rt></ruby>に<ruby>伝える<rt>つたえる</rt></ruby><ruby>行動<rt>こうどう</rt></ruby>は？",
     "Which action gives the fire service an address and symptoms to request an ambulance?"
    ],
    [
     "119<ruby>番<rt>ばん</rt></ruby>への<ruby>通報<rt>つうほう</rt></ruby>",
     "Calling 119"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby><ruby>誘導<rt>ゆうどう</rt></ruby>",
     "Guiding evacuation"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>",
     "Evacuation drill"
    ],
    [
     "<ruby>救急<rt>きゅうきゅう</rt></ruby>の<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>は119<ruby>番<rt>ばん</rt></ruby>です。",
     "Japan uses 119 for ambulances."
    ]
   ],
   [
    [
     "<ruby>火災<rt>かさい</rt></ruby>の<ruby>時<rt>とき</rt></ruby>に<ruby>お客様<rt>おきゃくさま</rt></ruby>を<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>出口<rt>でぐち</rt></ruby>まで<ruby>案内<rt>あんない</rt></ruby>する<ruby>仕事<rt>しごと</rt></ruby>は？",
     "What is guiding guests to safe exits during a real fire called?"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby><ruby>誘導<rt>ゆうどう</rt></ruby>",
     "Guiding evacuation"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>",
     "Evacuation drill"
    ],
    [
     "119<ruby>番<rt>ばん</rt></ruby>への<ruby>通報<rt>つうほう</rt></ruby>",
     "Calling 119"
    ],
    [
     "<ruby>使える<rt>つかえる</rt></ruby><ruby>経路<rt>けいろ</rt></ruby>を<ruby>選び<rt>えらび</rt></ruby>ます。",
     "Choose a safe available route."
    ]
   ],
   [
    [
     "<ruby>災害<rt>さいがい</rt></ruby>が<ruby>起こる<rt>おこる</rt></ruby><ruby>前<rt>まえ</rt></ruby>に、<ruby>逃げる<rt>にげる</rt></ruby><ruby>手順<rt>てじゅん</rt></ruby>を<ruby>全員<rt>ぜんいん</rt></ruby>で<ruby>練習<rt>れんしゅう</rt></ruby>する<ruby>活動<rt>かつどう</rt></ruby>は？",
     "What is group practice of escape procedures before a disaster?"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby><ruby>訓練<rt>くんれん</rt></ruby>",
     "Evacuation drill"
    ],
    [
     "119<ruby>番<rt>ばん</rt></ruby>への<ruby>通報<rt>つうほう</rt></ruby>",
     "Calling 119"
    ],
    [
     "<ruby>避難<rt>ひなん</rt></ruby><ruby>誘導<rt>ゆうどう</rt></ruby>",
     "Guiding evacuation"
    ],
    [
     "<ruby>本番<rt>ほんばん</rt></ruby>に<ruby>備え<rt>そなえ</rt></ruby>て<ruby>繰り返し<rt>くりかえし</rt></ruby>ます。",
     "Rehearse to prepare for emergencies."
    ]
   ],
   [
    [
     "<ruby>空室<rt>くうしつ</rt></ruby>の<ruby>不要<rt>ふよう</rt></ruby>な<ruby>照明<rt>しょうめい</rt></ruby>を<ruby>消す<rt>けす</rt></ruby><ruby>目的<rt>もくてき</rt></ruby>は？",
     "Why switch off unnecessary lights in vacant rooms?"
    ],
    [
     "<ruby>節電<rt>せつでん</rt></ruby>",
     "Power saving"
    ],
    [
     "<ruby>節水<rt>せっすい</rt></ruby>",
     "Water conservation"
    ],
    [
     "<ruby>分別<rt>ぶんべつ</rt></ruby>",
     "Waste sorting"
    ],
    [
     "<ruby>電気<rt>でんき</rt></ruby>の<ruby>無駄<rt>むだ</rt></ruby>を<ruby>減らし<rt>へらし</rt></ruby>ます。",
     "Reduce electricity use."
    ]
   ],
   [
    [
     "<ruby>使っ<rt>つかっ</rt></ruby>ていない<ruby>蛇口<rt>じゃぐち</rt></ruby>を<ruby>閉める<rt>しめる</rt></ruby><ruby>目的<rt>もくてき</rt></ruby>は？",
     "Why turn off an unused tap?"
    ],
    [
     "<ruby>節水<rt>せっすい</rt></ruby>",
     "Water conservation"
    ],
    [
     "<ruby>分別<rt>ぶんべつ</rt></ruby>",
     "Waste sorting"
    ],
    [
     "<ruby>節電<rt>せつでん</rt></ruby>",
     "Power saving"
    ],
    [
     "<ruby>水<rt>みず</rt></ruby>を<ruby>流し<rt>ながし</rt></ruby><ruby>続け<rt>つづけ</rt></ruby>ないためです。",
     "Avoid running water needlessly."
    ]
   ],
   [
    [
     "びんと<ruby>紙<rt>かみ</rt></ruby>を<ruby>ごみ箱<rt>ごみばこ</rt></ruby>に<ruby>別々<rt>べつべつ</rt></ruby>に<ruby>入れる<rt>いれる</rt></ruby><ruby>行動<rt>こうどう</rt></ruby>は？",
     "What is placing bottles and paper into different bins called?"
    ],
    [
     "<ruby>分別<rt>ぶんべつ</rt></ruby>",
     "Waste sorting"
    ],
    [
     "<ruby>節電<rt>せつでん</rt></ruby>",
     "Power saving"
    ],
    [
     "<ruby>節水<rt>せっすい</rt></ruby>",
     "Water conservation"
    ],
    [
     "<ruby>種類<rt>しゅるい</rt></ruby>に<ruby>合わせ<rt>あわせ</rt></ruby>て<ruby>捨て<rt>すて</rt></ruby>ます。",
     "Separate materials by type."
    ]
   ],
   [
    [
     "<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>な50<ruby>室<rt>しつ</rt></ruby>のうち、25<ruby>室<rt>しつ</rt></ruby>が<ruby>空い<rt>あい</rt></ruby>ています。<ruby>今日<rt>きょう</rt></ruby>のOCCは？",
     "Of 50 available rooms, 25 are vacant. Find today’s OCC. Which option fits?"
    ],
    [
     "50％",
     "50%"
    ],
    [
     "60％",
     "60%"
    ],
    [
     "80％",
     "80%"
    ],
    [
     "<ruby>売れ<rt>うれ</rt></ruby>た25<ruby>室<rt>しつ</rt></ruby>を50で<ruby>割り<rt>わり</rt></ruby>ます。",
     "25 sold divided by 50."
    ]
   ],
   [
    [
     "<ruby>昨日<rt>きのう</rt></ruby>の<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>売上<rt>うりあげ</rt></ruby>は12<ruby>万<rt>まん</rt></ruby><ruby>円<rt>えん</rt></ruby>、ADRは1<ruby>万<rt>まん</rt></ruby><ruby>円<rt>えん</rt></ruby>。<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>な20<ruby>室<rt>しつ</rt></ruby>の<ruby>稼働<rt>かどう</rt></ruby><ruby>率<rt>りつ</rt></ruby>は？",
     "Revenue was ¥120,000 at ¥10,000 ADR with 20 rooms available. Find occupancy. Which option fits?"
    ],
    [
     "60％",
     "60%"
    ],
    [
     "80％",
     "80%"
    ],
    [
     "50％",
     "50%"
    ],
    [
     "12<ruby>室<rt>しつ</rt></ruby>が<ruby>売れ<rt>うれ</rt></ruby>たので12÷20です。",
     "12 rooms sold out of 20."
    ]
   ],
   [
    [
     "<ruby>営業<rt>えいぎょう</rt></ruby><ruby>報告<rt>ほうこく</rt></ruby>に「ADRは9000<ruby>円<rt>えん</rt></ruby>、RevPARは7200<ruby>円<rt>えん</rt></ruby>」とあります。<ruby>稼働<rt>かどう</rt></ruby><ruby>率<rt>りつ</rt></ruby>は？",
     "The report lists ¥9,000 ADR and ¥7,200 RevPAR. What is occupancy?"
    ],
    [
     "80％",
     "80%"
    ],
    [
     "50％",
     "50%"
    ],
    [
     "60％",
     "60%"
    ],
    [
     "7200を9000で<ruby>割り<rt>わり</rt></ruby>ます。",
     "Divide 7,200 by 9,000."
    ]
   ],
   [
    [
     "<ruby>相手<rt>あいて</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>しました。<ruby>希望<rt>きぼう</rt></ruby>の<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>は<ruby>今<rt>いま</rt></ruby>すぐ<ruby>電話<rt>でんわ</rt></ruby>に<ruby>出<rt>で</rt></ruby>られます。<ruby>次<rt>つぎ</rt></ruby>は？",
     "You verified the caller’s name. The requested colleague is free now. Next step?"
    ],
    [
     "<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>取り次ぐ<rt>とりつぐ</rt></ruby>",
     "Transfer to the colleague"
    ],
    [
     "<ruby>折り返し<rt>おりかえし</rt></ruby>の<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Ask for a callback number"
    ],
    [
     "<ruby>責任<rt>せきにん</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>する",
     "Report to the supervisor"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>の<ruby>名前<rt>なまえ</rt></ruby>を<ruby>伝え<rt>つたえ</rt></ruby>てつなぎます。",
     "Announce the caller before connecting."
    ]
   ],
   [
    [
     "<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>は<ruby>外出<rt>がいしゅつ</rt></ruby><ruby>中<rt>ちゅう</rt></ruby>です。「<ruby>帰っ<rt>かえっ</rt></ruby>たら<ruby>電話<rt>でんわ</rt></ruby>をください」と<ruby>言わ<rt>いわ</rt></ruby>れ、<ruby>番号<rt>ばんごう</rt></ruby>は<ruby>不明<rt>ふめい</rt></ruby>です。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A caller wants a call back when your colleague returns. You lack their number. Which option fits?"
    ],
    [
     "<ruby>折り返し<rt>おりかえし</rt></ruby>の<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Ask for a callback number"
    ],
    [
     "<ruby>責任<rt>せきにん</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>する",
     "Report to the supervisor"
    ],
    [
     "<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>取り次ぐ<rt>とりつぐ</rt></ruby>",
     "Transfer to the colleague"
    ],
    [
     "<ruby>番号<rt>ばんごう</rt></ruby>を<ruby>聞い<rt>きい</rt></ruby>て<ruby>復唱<rt>ふくしょう</rt></ruby>します。",
     "Ask for the number and repeat it."
    ]
   ],
   [
    [
     "<ruby>料金<rt>りょうきん</rt></ruby>の<ruby>苦情<rt>くじょう</rt></ruby>を<ruby>聞い<rt>きい</rt></ruby>ておわびしました。<ruby>返金<rt>へんきん</rt></ruby>には<ruby>上司<rt>じょうし</rt></ruby>の<ruby>許可<rt>きょか</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>です。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "You apologized for a billing complaint. A refund needs manager approval. Which option fits?"
    ],
    [
     "<ruby>責任<rt>せきにん</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>する",
     "Report to the supervisor"
    ],
    [
     "<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>に<ruby>取り次ぐ<rt>とりつぐ</rt></ruby>",
     "Transfer to the colleague"
    ],
    [
     "<ruby>折り返し<rt>おりかえし</rt></ruby>の<ruby>連絡<rt>れんらく</rt></ruby><ruby>先<rt>さき</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Ask for a callback number"
    ],
    [
     "<ruby>勝手<rt>かって</rt></ruby>に<ruby>返金<rt>へんきん</rt></ruby>を<ruby>約束<rt>やくそく</rt></ruby>しません。",
     "Avoid unauthorized promises."
    ]
   ],
   [
    [
     "<ruby>旅館<rt>りょかん</rt></ruby>でお<ruby>迎え<rt>むかえ</rt></ruby>から<ruby>客室<rt>きゃくしつ</rt></ruby>での<ruby>夕食<rt>ゆうしょく</rt></ruby>の<ruby>世話<rt>せわ</rt></ruby>まで<ruby>行う<rt>おこなう</rt></ruby>のは？",
     "Who welcomes people and helps serve dinner in their room at a ryokan?"
    ],
    [
     "<ruby>仲居<rt>なかい</rt></ruby>",
     "Ryokan attendant"
    ],
    [
     "ドアマン",
     "Doorman"
    ],
    [
     "コンシェルジュ",
     "Concierge"
    ],
    [
     "<ruby>旅館<rt>りょかん</rt></ruby><ruby>特有<rt>とくゆう</rt></ruby>の<ruby>接客<rt>せっきゃく</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>です。",
     "This role is specific to Japanese inns."
    ]
   ],
   [
    [
     "ホテルの<ruby>玄関<rt>げんかん</rt></ruby>で<ruby>車<rt>くるま</rt></ruby>から<ruby>降りる<rt>おりる</rt></ruby><ruby>方<rt>かた</rt></ruby>を<ruby>迎え<rt>むかえ</rt></ruby>、<ruby>受付<rt>うけつけ</rt></ruby>へ<ruby>案内<rt>あんない</rt></ruby>するのは？",
     "Who greets people stepping out of cars and directs them to reception?"
    ],
    [
     "ドアマン",
     "Doorman"
    ],
    [
     "コンシェルジュ",
     "Concierge"
    ],
    [
     "<ruby>仲居<rt>なかい</rt></ruby>",
     "Ryokan attendant"
    ],
    [
     "<ruby>玄関<rt>げんかん</rt></ruby>で<ruby>出迎え<rt>でむかえ</rt></ruby>と<ruby>見送り<rt>みおくり</rt></ruby>をします。",
     "The role covers greetings and farewells at the entrance."
    ]
   ],
   [
    [
     "<ruby>大きな<rt>おおきな</rt></ruby>ホテルで<ruby>観光<rt>かんこう</rt></ruby>や<ruby>劇場<rt>げきじょう</rt></ruby>の<ruby>手配<rt>てはい</rt></ruby>を<ruby>専門<rt>せんもん</rt></ruby>にするのは？",
     "Who specializes in arranging outings and theater visits in a large hotel?"
    ],
    [
     "コンシェルジュ",
     "Concierge"
    ],
    [
     "<ruby>仲居<rt>なかい</rt></ruby>",
     "Ryokan attendant"
    ],
    [
     "ドアマン",
     "Doorman"
    ],
    [
     "<ruby>館外<rt>かんがい</rt></ruby>の<ruby>案内<rt>あんない</rt></ruby>にも<ruby>詳しい<rt>くわしい</rt></ruby><ruby>人<rt>ひと</rt></ruby>です。",
     "This specialist knows the surrounding area."
    ]
   ],
   [
    [
     "<ruby>明細<rt>めいさい</rt></ruby>に「<ruby>接客<rt>せっきゃく</rt></ruby>などの<ruby>費用<rt>ひよう</rt></ruby>として<ruby>室料<rt>しつりょう</rt></ruby>の10％」とあります。どの<ruby>項目<rt>こうもく</rt></ruby>ですか。",
     "Which line covers a stated 10% hospitality fee on the room rate?"
    ],
    [
     "サービス<ruby>料<rt>りょう</rt></ruby>",
     "Service charge"
    ],
    [
     "<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>",
     "Bathing tax"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>税<rt>ぜい</rt></ruby>",
     "Accommodation tax"
    ],
    [
     "<ruby>税<rt>ぜい</rt></ruby>とは<ruby>別<rt>べつ</rt></ruby>のサービスの<ruby>対価<rt>たいか</rt></ruby>です。",
     "It is a fee for service."
    ]
   ],
   [
    [
     "<ruby>明細<rt>めいさい</rt></ruby>で<ruby>温泉<rt>おんせん</rt></ruby>の<ruby>利用<rt>りよう</rt></ruby>に<ruby>関係<rt>かんけい</rt></ruby>する<ruby>税<rt>ぜい</rt></ruby>は？",
     "Which tax on the statement relates to hot spring use?"
    ],
    [
     "<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>",
     "Bathing tax"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>税<rt>ぜい</rt></ruby>",
     "Accommodation tax"
    ],
    [
     "サービス<ruby>料<rt>りょう</rt></ruby>",
     "Service charge"
    ],
    [
     "<ruby>温泉<rt>おんせん</rt></ruby>の<ruby>入浴<rt>にゅうよく</rt></ruby>に<ruby>関係<rt>かんけい</rt></ruby>します。",
     "It relates to bathing in hot springs."
    ]
   ],
   [
    [
     "<ruby>地域<rt>ちいき</rt></ruby>によってホテルに<ruby>泊まる<rt>とまる</rt></ruby>ことに<ruby>対し<rt>たいし</rt></ruby>てかかる<ruby>税<rt>ぜい</rt></ruby>は？",
     "What tax in some areas specifically applies to staying overnight?"
    ],
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby><ruby>税<rt>ぜい</rt></ruby>",
     "Accommodation tax"
    ],
    [
     "サービス<ruby>料<rt>りょう</rt></ruby>",
     "Service charge"
    ],
    [
     "<ruby>入湯税<rt>にゅうとうぜい</rt></ruby>",
     "Bathing tax"
    ],
    [
     "<ruby>地域<rt>ちいき</rt></ruby>ごとに<ruby>条件<rt>じょうけん</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Check the conditions for the area."
    ]
   ],
   [
    [
     "<ruby>同じ<rt>おなじ</rt></ruby>ホテルで<ruby>月曜<rt>げつよう</rt></ruby>から<ruby>木曜<rt>もくよう</rt></ruby>の<ruby>朝<rt>あさ</rt></ruby>まで<ruby>過ごす<rt>すごす</rt></ruby><ruby>泊まり<rt>とまり</rt></ruby><ruby>方<rt>かた</rt></ruby>は？",
     "What describes staying Monday to Thursday morning at one hotel?"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby>",
     "Consecutive nights"
    ],
    [
     "<ruby>日帰り<rt>ひがえり</rt></ruby>",
     "Day trip"
    ],
    [
     "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
     "One night with two meals"
    ],
    [
     "<ruby>月曜<rt>げつよう</rt></ruby>の<ruby>夜<rt>よる</rt></ruby>から<ruby>三泊<rt>さんぱく</rt></ruby>です。",
     "The guest stays three nights in a row."
    ]
   ],
   [
    [
     "<ruby>宿泊<rt>しゅくはく</rt></ruby>せずに<ruby>昼食<rt>ちゅうしょく</rt></ruby>と<ruby>温泉<rt>おんせん</rt></ruby>を<ruby>楽しむ<rt>たのしむ</rt></ruby>プランは？",
     "Which plan combines lunch and the hot spring with no overnight stay?"
    ],
    [
     "<ruby>日帰り<rt>ひがえり</rt></ruby>",
     "Day trip"
    ],
    [
     "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
     "One night with two meals"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby>",
     "Consecutive nights"
    ],
    [
     "その<ruby>日<rt>ひ</rt></ruby>のうちに<ruby>帰り<rt>かえり</rt></ruby>ます。",
     "The guest returns the same day."
    ]
   ],
   [
    [
     "<ruby>土曜<rt>どよう</rt></ruby>の<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>日曜<rt>にちよう</rt></ruby>の<ruby>朝食<rt>ちょうしょく</rt></ruby>を<ruby>含む<rt>ふくむ</rt></ruby><ruby>一晩<rt>ひとばん</rt></ruby>のプランは？",
     "Which overnight plan includes Saturday dinner and Sunday breakfast?"
    ],
    [
     "<ruby>一泊二食<rt>いっぱくにしょく</rt></ruby>",
     "One night with two meals"
    ],
    [
     "<ruby>連泊<rt>れんぱく</rt></ruby>",
     "Consecutive nights"
    ],
    [
     "<ruby>日帰り<rt>ひがえり</rt></ruby>",
     "Day trip"
    ],
    [
     "<ruby>夕食<rt>ゆうしょく</rt></ruby>と<ruby>朝食<rt>ちょうしょく</rt></ruby>で<ruby>二食<rt>にしょく</rt></ruby>です。",
     "Dinner and breakfast make two meals."
    ]
   ],
   [
    [
     "<ruby>売れ<rt>うれ</rt></ruby>た<ruby>室数<rt>しつすう</rt></ruby>を<ruby>販売<rt>はんばい</rt></ruby><ruby>可能<rt>かのう</rt></ruby>な<ruby>室数<rt>しつすう</rt></ruby>で<ruby>割っ<rt>わっ</rt></ruby>て<ruby>求める<rt>もとめる</rt></ruby><ruby>割合<rt>わりあい</rt></ruby>は？",
     "Which ratio divides sold rooms by available rooms?"
    ],
    [
     "<ruby>稼働<rt>かどう</rt></ruby><ruby>率<rt>りつ</rt></ruby>",
     "Occupancy rate"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>平均<rt>へいきん</rt></ruby><ruby>単価<rt>たんか</rt></ruby>",
     "Average daily rate"
    ],
    [
     "レベニューマネジメント",
     "Revenue management"
    ],
    [
     "<ruby>割合<rt>わりあい</rt></ruby>を<ruby>百<rt>ひゃく</rt></ruby><ruby>分<rt>ふん</rt></ruby><ruby>率<rt>りつ</rt></ruby>で<ruby>示し<rt>しめし</rt></ruby>ます。",
     "Report the share as a percentage."
    ]
   ],
   [
    [
     "<ruby>売れ<rt>うれ</rt></ruby>た<ruby>部屋<rt>へや</rt></ruby><ruby>一室<rt>いっしつ</rt></ruby>の<ruby>平均<rt>へいきん</rt></ruby><ruby>価格<rt>かかく</rt></ruby>を<ruby>示す<rt>しめす</rt></ruby><ruby>指標<rt>しひょう</rt></ruby>は？",
     "Which indicator represents the mean price of a sold room?"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>平均<rt>へいきん</rt></ruby><ruby>単価<rt>たんか</rt></ruby>",
     "Average daily rate"
    ],
    [
     "レベニューマネジメント",
     "Revenue management"
    ],
    [
     "<ruby>稼働<rt>かどう</rt></ruby><ruby>率<rt>りつ</rt></ruby>",
     "Occupancy rate"
    ],
    [
     "<ruby>売上<rt>うりあげ</rt></ruby>を<ruby>稼働<rt>かどう</rt></ruby>した<ruby>室数<rt>しつすう</rt></ruby>で<ruby>割り<rt>わり</rt></ruby>ます。",
     "Divide revenue by occupied rooms."
    ]
   ],
   [
    [
     "<ruby>需要<rt>じゅよう</rt></ruby>を<ruby>予測<rt>よそく</rt></ruby>し、<ruby>価格<rt>かかく</rt></ruby>や<ruby>販売<rt>はんばい</rt></ruby><ruby>数<rt>すう</rt></ruby>を<ruby>調整<rt>ちょうせい</rt></ruby>して<ruby>利益<rt>りえき</rt></ruby>を<ruby>高める<rt>たかめる</rt></ruby><ruby>考え<rt>かんがえ</rt></ruby><ruby>方<rt>かた</rt></ruby>は？",
     "Which approach forecasts demand and manages prices and sales for profit?"
    ],
    [
     "レベニューマネジメント",
     "Revenue management"
    ],
    [
     "<ruby>稼働<rt>かどう</rt></ruby><ruby>率<rt>りつ</rt></ruby>",
     "Occupancy rate"
    ],
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby><ruby>平均<rt>へいきん</rt></ruby><ruby>単価<rt>たんか</rt></ruby>",
     "Average daily rate"
    ],
    [
     "<ruby>過去<rt>かこ</rt></ruby>の<ruby>予約<rt>よやく</rt></ruby>や<ruby>市場<rt>しじょう</rt></ruby>を<ruby>分析<rt>ぶんせき</rt></ruby>します。",
     "Study past bookings and market conditions."
    ]
   ],
   [
    [
     "<ruby>紙<rt>かみ</rt></ruby>とペンで<ruby>やり取り<rt>やりとり</rt></ruby>する<ruby>方法<rt>ほうほう</rt></ruby>は？",
     "What is communicating using paper and pen called?"
    ],
    [
     "<ruby>筆談<rt>ひつだん</rt></ruby>",
     "Written communication"
    ],
    [
     "<ruby>手話<rt>しゅわ</rt></ruby>",
     "Sign language"
    ],
    [
     "バリアフリー",
     "Barrier-free access"
    ],
    [
     "<ruby>文字<rt>もじ</rt></ruby>で<ruby>伝え合い<rt>つたえあい</rt></ruby>ます。",
     "Both parties use writing."
    ]
   ],
   [
    [
     "<ruby>手<rt>て</rt></ruby>の<ruby>動き<rt>うごき</rt></ruby>や<ruby>表情<rt>ひょうじょう</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby><ruby>言語<rt>げんご</rt></ruby>は？",
     "Which language uses hand movements and facial expressions?"
    ],
    [
     "<ruby>手話<rt>しゅわ</rt></ruby>",
     "Sign language"
    ],
    [
     "バリアフリー",
     "Barrier-free access"
    ],
    [
     "<ruby>筆談<rt>ひつだん</rt></ruby>",
     "Written communication"
    ],
    [
     "<ruby>本人<rt>ほんにん</rt></ruby>が<ruby>希望<rt>きぼう</rt></ruby>する<ruby>言語<rt>げんご</rt></ruby>で<ruby>対応<rt>たいおう</rt></ruby>します。",
     "Use the guest’s preferred form of communication."
    ]
   ],
   [
    [
     "<ruby>段差<rt>だんさ</rt></ruby>をなくして<ruby>誰<rt>だれ</rt></ruby>でも<ruby>移動<rt>いどう</rt></ruby>しやすくする<ruby>考え<rt>かんがえ</rt></ruby><ruby>方<rt>かた</rt></ruby>は？",
     "Which idea removes steps and obstacles for easier access?"
    ],
    [
     "バリアフリー",
     "Barrier-free access"
    ],
    [
     "<ruby>筆談<rt>ひつだん</rt></ruby>",
     "Written communication"
    ],
    [
     "<ruby>手話<rt>しゅわ</rt></ruby>",
     "Sign language"
    ],
    [
     "<ruby>利用<rt>りよう</rt></ruby>しにくい<ruby>所<rt>ところ</rt></ruby>を<ruby>減らし<rt>へらし</rt></ruby>ます。",
     "Remove obstacles to access."
    ]
   ],
   [
    [
     "<ruby>自分<rt>じぶん</rt></ruby>の<ruby>勤務<rt>きんむ</rt></ruby>が<ruby>終わり<rt>おわり</rt></ruby>、まだ<ruby>働く<rt>はたらく</rt></ruby><ruby>人<rt>ひと</rt></ruby>に<ruby>帰る<rt>かえる</rt></ruby>ことを<ruby>伝え<rt>つたえ</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Your shift has ended and colleagues are still working. What do you say?"
    ],
    [
     "お<ruby>先に<rt>さきに</rt></ruby><ruby>失礼<rt>しつれい</rt></ruby>します",
     "Excuse me for leaving first"
    ],
    [
     "お<ruby>疲れ<rt>つかれ</rt></ruby><ruby>様<rt>さま</rt></ruby>でした",
     "Thank you for your work"
    ],
    [
     "<ruby>休憩<rt>きゅうけい</rt></ruby>に<ruby>入り<rt>はいり</rt></ruby>ます",
     "I am going on break"
    ],
    [
     "<ruby>先に<rt>さきに</rt></ruby><ruby>帰る<rt>かえる</rt></ruby><ruby>側<rt>がわ</rt></ruby>の<ruby>言葉<rt>ことば</rt></ruby>です。",
     "The departing person says this."
    ]
   ],
   [
    [
     "<ruby>同僚<rt>どうりょう</rt></ruby>の<ruby>仕事<rt>しごと</rt></ruby>が<ruby>終わり<rt>おわり</rt></ruby>ました。<ruby>残る<rt>のこる</rt></ruby><ruby>自分<rt>じぶん</rt></ruby>がねぎらいます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Your colleague finishes work. How do you acknowledge their efforts as you stay?"
    ],
    [
     "お<ruby>疲れ<rt>つかれ</rt></ruby><ruby>様<rt>さま</rt></ruby>でした",
     "Thank you for your work"
    ],
    [
     "<ruby>休憩<rt>きゅうけい</rt></ruby>に<ruby>入り<rt>はいり</rt></ruby>ます",
     "I am going on break"
    ],
    [
     "お<ruby>先に<rt>さきに</rt></ruby><ruby>失礼<rt>しつれい</rt></ruby>します",
     "Excuse me for leaving first"
    ],
    [
     "<ruby>相手<rt>あいて</rt></ruby>の<ruby>働き<rt>はたらき</rt></ruby>に<ruby>感謝<rt>かんしゃ</rt></ruby>を<ruby>伝え<rt>つたえ</rt></ruby>ます。",
     "Recognize the other person’s work."
    ]
   ],
   [
    [
     "<ruby>勤務<rt>きんむ</rt></ruby>の<ruby>途中<rt>とちゅう</rt></ruby>で<ruby>昼休み<rt>ひるやすみ</rt></ruby>に<ruby>行く<rt>いく</rt></ruby>ことを<ruby>同僚<rt>どうりょう</rt></ruby>に<ruby>伝え<rt>つたえ</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Tell colleagues you are leaving for a mid-shift lunch break. Which option fits?"
    ],
    [
     "<ruby>休憩<rt>きゅうけい</rt></ruby>に<ruby>入り<rt>はいり</rt></ruby>ます",
     "I am going on break"
    ],
    [
     "お<ruby>先に<rt>さきに</rt></ruby><ruby>失礼<rt>しつれい</rt></ruby>します",
     "Excuse me for leaving first"
    ],
    [
     "お<ruby>疲れ<rt>つかれ</rt></ruby><ruby>様<rt>さま</rt></ruby>でした",
     "Thank you for your work"
    ],
    [
     "<ruby>休む<rt>やすむ</rt></ruby><ruby>前<rt>まえ</rt></ruby>に<ruby>声<rt>こえ</rt></ruby>をかけます。",
     "Let the team know before leaving the desk."
    ]
   ],
   [
    [
     "<ruby>洋食<rt>ようしょく</rt></ruby>で<ruby>肉<rt>にく</rt></ruby>を<ruby>切る<rt>きる</rt></ruby>ため<ruby>基本<rt>きほん</rt></ruby><ruby>的<rt>てき</rt></ruby>に<ruby>右手<rt>みぎて</rt></ruby>で<ruby>持つ<rt>もつ</rt></ruby><ruby>物<rt>もの</rt></ruby>は？",
     "Which utensil is normally held in the right hand to cut meat?"
    ],
    [
     "ナイフ",
     "Knife"
    ],
    [
     "フォーク",
     "Fork"
    ],
    [
     "バタースプレッダー",
     "Butter spreader"
    ],
    [
     "<ruby>切る<rt>きる</rt></ruby><ruby>道具<rt>どうぐ</rt></ruby>は<ruby>右<rt>みぎ</rt></ruby>に<ruby>置き<rt>おき</rt></ruby>ます。",
     "The cutting utensil sits to the right."
    ]
   ],
   [
    [
     "<ruby>洋食<rt>ようしょく</rt></ruby>で<ruby>肉<rt>にく</rt></ruby>を<ruby>押さえる<rt>おさえる</rt></ruby>ため<ruby>左手<rt>ひだりて</rt></ruby>で<ruby>持つ<rt>もつ</rt></ruby><ruby>物<rt>もの</rt></ruby>は？",
     "Which utensil is held in the left hand to steady meat?"
    ],
    [
     "フォーク",
     "Fork"
    ],
    [
     "バタースプレッダー",
     "Butter spreader"
    ],
    [
     "ナイフ",
     "Knife"
    ],
    [
     "<ruby>左側<rt>ひだりがわ</rt></ruby>に<ruby>並べ<rt>ならべ</rt></ruby>ます。",
     "Set it to the left."
    ]
   ],
   [
    [
     "パンにバターを<ruby>塗る<rt>ぬる</rt></ruby><ruby>専用<rt>せんよう</rt></ruby>の<ruby>道具<rt>どうぐ</rt></ruby>は？",
     "What is the dedicated utensil for spreading butter on bread?"
    ],
    [
     "バタースプレッダー",
     "Butter spreader"
    ],
    [
     "ナイフ",
     "Knife"
    ],
    [
     "フォーク",
     "Fork"
    ],
    [
     "パンを<ruby>直接<rt>ちょくせつ</rt></ruby>バターに<ruby>付け<rt>つけ</rt></ruby>ません。",
     "Avoid dipping bread directly into butter."
    ]
   ],
   [
    [
     "<ruby>店内<rt>てんない</rt></ruby>でコースを<ruby>選ば<rt>えらば</rt></ruby>ず<ruby>単品<rt>たんぴん</rt></ruby>ごとに<ruby>注文<rt>ちゅうもん</rt></ruby>して<ruby>食べる<rt>たべる</rt></ruby><ruby>形式<rt>けいしき</rt></ruby>は？",
     "Which dine-in style lets guests order separate items instead of a set meal?"
    ],
    [
     "アラカルト",
     "À la carte"
    ],
    [
     "ビュッフェ",
     "Buffet"
    ],
    [
     "テイクアウト",
     "Takeout"
    ],
    [
     "メニューから<ruby>一品<rt>いっぴん</rt></ruby>ずつ<ruby>選び<rt>えらび</rt></ruby>ます。",
     "Choose each dish from a menu."
    ]
   ],
   [
    [
     "<ruby>大皿<rt>おおざら</rt></ruby>に<ruby>並ぶ<rt>ならぶ</rt></ruby><ruby>多く<rt>おおく</rt></ruby>の<ruby>料理<rt>りょうり</rt></ruby>から<ruby>自分<rt>じぶん</rt></ruby>で<ruby>取る<rt>とる</rt></ruby><ruby>形式<rt>けいしき</rt></ruby>は？",
     "What style lets diners help themselves from platters?"
    ],
    [
     "ビュッフェ",
     "Buffet"
    ],
    [
     "テイクアウト",
     "Takeout"
    ],
    [
     "アラカルト",
     "À la carte"
    ],
    [
     "<ruby>自分<rt>じぶん</rt></ruby>で<ruby>量<rt>りょう</rt></ruby>を<ruby>決め<rt>きめ</rt></ruby>られます。",
     "Diners choose their own portions."
    ]
   ],
   [
    [
     "<ruby>料理<rt>りょうり</rt></ruby>を<ruby>箱<rt>ばこ</rt></ruby>に<ruby>入れ<rt>いれ</rt></ruby>てもらい、<ruby>店<rt>みせ</rt></ruby>の<ruby>外<rt>そと</rt></ruby>で<ruby>食べる<rt>たべる</rt></ruby><ruby>形式<rt>けいしき</rt></ruby>は？",
     "What is ordering a boxed meal to eat away from the restaurant called?"
    ],
    [
     "テイクアウト",
     "Takeout"
    ],
    [
     "アラカルト",
     "À la carte"
    ],
    [
     "ビュッフェ",
     "Buffet"
    ],
    [
     "<ruby>店<rt>みせ</rt></ruby>から<ruby>持ち帰り<rt>もちかえり</rt></ruby>ます。",
     "The diner takes the meal away."
    ]
   ],
   [
    [
     "<ruby>火災<rt>かさい</rt></ruby>を<ruby>知ら<rt>しら</rt></ruby>せて<ruby>周り<rt>まわり</rt></ruby>に<ruby>危険<rt>きけん</rt></ruby>を<ruby>伝える<rt>つたえる</rt></ruby><ruby>設備<rt>せつび</rt></ruby>は？",
     "Which installation warns people of a fire?"
    ],
    [
     "<ruby>火災報知器<rt>かさいほうちき</rt></ruby>",
     "Fire alarm"
    ],
    [
     "<ruby>消火<rt>しょうか</rt></ruby><ruby>器<rt>き</rt></ruby>",
     "Fire extinguisher"
    ],
    [
     "<ruby>非常口<rt>ひじょうぐち</rt></ruby>",
     "Emergency exit"
    ],
    [
     "<ruby>音<rt>おと</rt></ruby>などで<ruby>異常<rt>いじょう</rt></ruby>を<ruby>知ら<rt>しら</rt></ruby>せます。",
     "Signals alert people to danger."
    ]
   ],
   [
    [
     "<ruby>安全<rt>あんぜん</rt></ruby>な<ruby>範囲<rt>はんい</rt></ruby>で<ruby>初期<rt>しょき</rt></ruby><ruby>消火<rt>しょうか</rt></ruby>に<ruby>使う<rt>つかう</rt></ruby><ruby>持ち運べる<rt>もちはこべる</rt></ruby><ruby>器具<rt>きぐ</rt></ruby>は？",
     "Which portable device is for early firefighting when safe?"
    ],
    [
     "<ruby>消火<rt>しょうか</rt></ruby><ruby>器<rt>き</rt></ruby>",
     "Fire extinguisher"
    ],
    [
     "<ruby>非常口<rt>ひじょうぐち</rt></ruby>",
     "Emergency exit"
    ],
    [
     "<ruby>火災報知器<rt>かさいほうちき</rt></ruby>",
     "Fire alarm"
    ],
    [
     "<ruby>使い<rt>つかい</rt></ruby><ruby>方<rt>かた</rt></ruby>を<ruby>訓練<rt>くんれん</rt></ruby>で<ruby>学び<rt>まなび</rt></ruby>ます。",
     "Learn its use in drills."
    ]
   ],
   [
    [
     "<ruby>避難<rt>ひなん</rt></ruby><ruby>経路<rt>けいろ</rt></ruby>の<ruby>先<rt>さき</rt></ruby>で<ruby>建物<rt>たてもの</rt></ruby>の<ruby>外<rt>そと</rt></ruby>へ<ruby>出る<rt>でる</rt></ruby>ための<ruby>出口<rt>でぐち</rt></ruby>は？",
     "Which marked exit leads out of the building during evacuation?"
    ],
    [
     "<ruby>非常口<rt>ひじょうぐち</rt></ruby>",
     "Emergency exit"
    ],
    [
     "<ruby>火災報知器<rt>かさいほうちき</rt></ruby>",
     "Fire alarm"
    ],
    [
     "<ruby>消火<rt>しょうか</rt></ruby><ruby>器<rt>き</rt></ruby>",
     "Fire extinguisher"
    ],
    [
     "<ruby>普段<rt>ふだん</rt></ruby>から<ruby>位置<rt>いち</rt></ruby>を<ruby>確かめ<rt>たしかめ</rt></ruby>ます。",
     "Learn its location in advance."
    ]
   ],
   [
    [
     "<ruby>階段<rt>かいだん</rt></ruby>を<ruby>上る<rt>のぼる</rt></ruby><ruby>人<rt>ひと</rt></ruby>が<ruby>手<rt>て</rt></ruby>でつかんで<ruby>体<rt>からだ</rt></ruby>を<ruby>支える<rt>ささえる</rt></ruby><ruby>設備<rt>せつび</rt></ruby>は？",
     "Which fitting supports people climbing stairs by giving them a grip?"
    ],
    [
     "<ruby>手すり<rt>てすり</rt></ruby>",
     "Handrail"
    ],
    [
     "スロープ",
     "Ramp"
    ],
    [
     "<ruby>空調<rt>くうちょう</rt></ruby><ruby>設備<rt>せつび</rt></ruby>",
     "Climate control"
    ],
    [
     "<ruby>転倒<rt>てんとう</rt></ruby>の<ruby>防止<rt>ぼうし</rt></ruby>に<ruby>役立ち<rt>やくだち</rt></ruby>ます。",
     "It helps prevent falls."
    ]
   ],
   [
    [
     "<ruby>車いす<rt>くるまいす</rt></ruby>で<ruby>段差<rt>だんさ</rt></ruby>を<ruby>越え<rt>こえ</rt></ruby>られるようにする<ruby>傾斜<rt>けいしゃ</rt></ruby>のある<ruby>通路<rt>つうろ</rt></ruby>は？",
     "Which sloped path gives wheelchair users access across a change in level?"
    ],
    [
     "スロープ",
     "Ramp"
    ],
    [
     "<ruby>空調<rt>くうちょう</rt></ruby><ruby>設備<rt>せつび</rt></ruby>",
     "Climate control"
    ],
    [
     "<ruby>手すり<rt>てすり</rt></ruby>",
     "Handrail"
    ],
    [
     "<ruby>段差<rt>だんさ</rt></ruby>の<ruby>移動<rt>いどう</rt></ruby>を<ruby>助け<rt>たすけ</rt></ruby>ます。",
     "It bridges different levels."
    ]
   ],
   [
    [
     "<ruby>客室<rt>きゃくしつ</rt></ruby>の<ruby>温度<rt>おんど</rt></ruby>を<ruby>調整<rt>ちょうせい</rt></ruby>するために<ruby>点検<rt>てんけん</rt></ruby>する<ruby>設備<rt>せつび</rt></ruby>は？",
     "Which equipment regulates room temperature and needs inspection?"
    ],
    [
     "<ruby>空調<rt>くうちょう</rt></ruby><ruby>設備<rt>せつび</rt></ruby>",
     "Climate control"
    ],
    [
     "<ruby>手すり<rt>てすり</rt></ruby>",
     "Handrail"
    ],
    [
     "スロープ",
     "Ramp"
    ],
    [
     "<ruby>冷房<rt>れいぼう</rt></ruby>や<ruby>暖房<rt>だんぼう</rt></ruby>の<ruby>異常<rt>いじょう</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。",
     "Check heating and cooling for faults."
    ]
   ],
   [
    [
     "<ruby>空室<rt>くうしつ</rt></ruby>があり、<ruby>利用<rt>りよう</rt></ruby><ruby>条件<rt>じょうけん</rt></ruby>も<ruby>全て<rt>すべて</rt></ruby><ruby>確認<rt>かくにん</rt></ruby><ruby>済み<rt>ずみ</rt></ruby>です。「この<ruby>内容<rt>ないよう</rt></ruby>で<ruby>予約<rt>よやく</rt></ruby>します」と<ruby>言わ<rt>いわ</rt></ruby>れました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Availability and terms are verified. The guest asks to book now. Which option fits?"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>を<ruby>確定<rt>かくてい</rt></ruby>する",
     "Confirm the booking"
    ],
    [
     "<ruby>別<rt>べつ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>を<ruby>提案<rt>ていあん</rt></ruby>する",
     "Offer another date"
    ],
    [
     "<ruby>取消<rt>とりけし</rt></ruby><ruby>料<rt>りょう</rt></ruby>を<ruby>案内<rt>あんない</rt></ruby>する",
     "Explain the cancellation fee"
    ],
    [
     "<ruby>合意<rt>ごうい</rt></ruby>した<ruby>内容<rt>ないよう</rt></ruby>で<ruby>登録<rt>とうろく</rt></ruby>します。",
     "Record the agreed booking."
    ]
   ],
   [
    [
     "<ruby>土曜<rt>どよう</rt></ruby><ruby>日<rt>ひ</rt></ruby>は<ruby>満室<rt>まんしつ</rt></ruby>です。「<ruby>近い<rt>ちかい</rt></ruby><ruby>日<rt>ひ</rt></ruby>ならいつでもいいです」と<ruby>言わ<rt>いわ</rt></ruby>れました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "Saturday is full. The caller can stay on a nearby date. Which option fits?"
    ],
    [
     "<ruby>別<rt>べつ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>を<ruby>提案<rt>ていあん</rt></ruby>する",
     "Offer another date"
    ],
    [
     "<ruby>取消<rt>とりけし</rt></ruby><ruby>料<rt>りょう</rt></ruby>を<ruby>案内<rt>あんない</rt></ruby>する",
     "Explain the cancellation fee"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>を<ruby>確定<rt>かくてい</rt></ruby>する",
     "Confirm the booking"
    ],
    [
     "<ruby>他<rt>ほか</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>の<ruby>空室<rt>くうしつ</rt></ruby>を<ruby>調べ<rt>しらべ</rt></ruby>ます。",
     "Check other dates before making an offer."
    ]
   ],
   [
    [
     "<ruby>本人<rt>ほんにん</rt></ruby><ruby>確認<rt>かくにん</rt></ruby>が<ruby>済み<rt>すみ</rt></ruby>、<ruby>当日<rt>とうじつ</rt></ruby>の<ruby>取消<rt>とりけし</rt></ruby><ruby>料<rt>りょう</rt></ruby>が<ruby>発生<rt>はっせい</rt></ruby>します。「いくらですか」と<ruby>聞か<rt>きか</rt></ruby>れました。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "The guest is verified. A same-day cancellation fee applies and they request the amount. Which option fits?"
    ],
    [
     "<ruby>取消<rt>とりけし</rt></ruby><ruby>料<rt>りょう</rt></ruby>を<ruby>案内<rt>あんない</rt></ruby>する",
     "Explain the cancellation fee"
    ],
    [
     "<ruby>予約<rt>よやく</rt></ruby>を<ruby>確定<rt>かくてい</rt></ruby>する",
     "Confirm the booking"
    ],
    [
     "<ruby>別<rt>べつ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>を<ruby>提案<rt>ていあん</rt></ruby>する",
     "Offer another date"
    ],
    [
     "<ruby>約款<rt>やっかん</rt></ruby>に<ruby>従い<rt>したがい</rt></ruby><ruby>金額<rt>きんがく</rt></ruby>を<ruby>説明<rt>せつめい</rt></ruby>します。",
     "Explain the charge under the booking terms."
    ]
   ],
   [
    [
     "そばアレルギーの<ruby>方<rt>ほう</rt></ruby>の<ruby>料理<rt>りょうり</rt></ruby>です。だしの<ruby>成分<rt>せいぶん</rt></ruby>が<ruby>不明<rt>ふめい</rt></ruby>で、<ruby>今<rt>いま</rt></ruby>から<ruby>出す<rt>だす</rt></ruby>ところです。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A guest has a buckwheat allergy. You are about to serve a dish with unidentified stock. Which option fits?"
    ],
    [
     "<ruby>提供<rt>ていきょう</rt></ruby>を<ruby>止め<rt>とめ</rt></ruby>て<ruby>確認<rt>かくにん</rt></ruby>する",
     "Hold service and verify"
    ],
    [
     "<ruby>別<rt>べつ</rt></ruby>の<ruby>清潔<rt>せいけつ</rt></ruby>な<ruby>器具<rt>きぐ</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby>",
     "Use separate clean utensils"
    ],
    [
     "<ruby>本人<rt>ほんにん</rt></ruby>の<ruby>希望<rt>きぼう</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Ask about individual preferences"
    ],
    [
     "<ruby>成分<rt>せいぶん</rt></ruby>が<ruby>分かる<rt>わかる</rt></ruby>まで<ruby>出し<rt>だし</rt></ruby>ません。",
     "Wait until the ingredients are verified."
    ]
   ],
   [
    [
     "<ruby>生肉<rt>なまにく</rt></ruby>を<ruby>切っ<rt>きっ</rt></ruby>た<ruby>包丁<rt>ほうちょう</rt></ruby>が<ruby>置い<rt>おい</rt></ruby>てあります。これから<ruby>生で<rt>なまで</rt></ruby><ruby>食べる<rt>たべる</rt></ruby><ruby>野菜<rt>やさい</rt></ruby>を<ruby>切り<rt>きり</rt></ruby>ます。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A knife used for raw meat is on the counter. You need to slice salad vegetables. Which option fits?"
    ],
    [
     "<ruby>別<rt>べつ</rt></ruby>の<ruby>清潔<rt>せいけつ</rt></ruby>な<ruby>器具<rt>きぐ</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby>",
     "Use separate clean utensils"
    ],
    [
     "<ruby>本人<rt>ほんにん</rt></ruby>の<ruby>希望<rt>きぼう</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Ask about individual preferences"
    ],
    [
     "<ruby>提供<rt>ていきょう</rt></ruby>を<ruby>止め<rt>とめ</rt></ruby>て<ruby>確認<rt>かくにん</rt></ruby>する",
     "Hold service and verify"
    ],
    [
     "<ruby>生肉<rt>なまにく</rt></ruby>の<ruby>菌<rt>きん</rt></ruby>が<ruby>移る<rt>うつる</rt></ruby>のを<ruby>防ぎ<rt>ふせぎ</rt></ruby>ます。",
     "Prevent transfer of bacteria from meat."
    ]
   ],
   [
    [
     "「ベジタリアンです」とだけ<ruby>聞き<rt>きき</rt></ruby>ました。<ruby>卵<rt>たまご</rt></ruby>を<ruby>食べる<rt>たべる</rt></ruby>か<ruby>分かり<rt>わかり</rt></ruby>ません。どれが<ruby>合い<rt>あい</rt></ruby>ますか。",
     "A vegetarian guest has not told you whether they eat eggs. How do you learn their preference?"
    ],
    [
     "<ruby>本人<rt>ほんにん</rt></ruby>の<ruby>希望<rt>きぼう</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
     "Ask about individual preferences"
    ],
    [
     "<ruby>提供<rt>ていきょう</rt></ruby>を<ruby>止め<rt>とめ</rt></ruby>て<ruby>確認<rt>かくにん</rt></ruby>する",
     "Hold service and verify"
    ],
    [
     "<ruby>別<rt>べつ</rt></ruby>の<ruby>清潔<rt>せいけつ</rt></ruby>な<ruby>器具<rt>きぐ</rt></ruby>を<ruby>使う<rt>つかう</rt></ruby>",
     "Use separate clean utensils"
    ],
    [
     "<ruby>食べ<rt>たべ</rt></ruby>られる<ruby>物<rt>もの</rt></ruby>は<ruby>人<rt>ひと</rt></ruby>によって<ruby>違い<rt>ちがい</rt></ruby>ます。",
     "Individual diets differ."
    ]
   ]
  ],
  "source": [
   0,
   0,
   1,
   2,
   2,
   3,
   4,
   4,
   5,
   5,
   6,
   6,
   7,
   7,
   8,
   8,
   9,
   9,
   10,
   10,
   11,
   11,
   12,
   12,
   13,
   13,
   13,
   13,
   13,
   13,
   3,
   5,
   8,
   12,
   11,
   13,
   0,
   0,
   0,
   1,
   1,
   1,
   4,
   4,
   4,
   6,
   6,
   6,
   7,
   7,
   7,
   8,
   8,
   8,
   10,
   10,
   10,
   11,
   11,
   11,
   13,
   13,
   13,
   13,
   13,
   13,
   5,
   5,
   5,
   9,
   9,
   9,
   2,
   2,
   2,
   3,
   3,
   3,
   4,
   4,
   4,
   5,
   5,
   5,
   8,
   8,
   8,
   9,
   9,
   9,
   11,
   11,
   11,
   12,
   12,
   12,
   13,
   13,
   13,
   13,
   13,
   13,
   0,
   0,
   0,
   12,
   12,
   12
  ]
 }
]