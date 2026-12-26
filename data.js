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
   ]
  ]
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
    "<ruby>言葉遣い<rt>ことばづかい</rt></ruby>",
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
   ]
  ],
  "q": [
   [
    [
     "<ruby>予約<rt>よやく</rt></ruby><ruby>表<rt>ひょう</rt></ruby>には「<ruby>田中様<rt>たなかさま</rt></ruby>、3<ruby>名<rt>めい</rt></ruby>、<ruby>朝食<rt>ちょうしょく</rt></ruby><ruby>付き<rt>つき</rt></ruby>」とあります。<ruby>田中様<rt>たなかさま</rt></ruby>は「4<ruby>人<rt>にん</rt></ruby>です」と<ruby>言い<rt>いい</rt></ruby>ました。<ruby>鍵<rt>かぎ</rt></ruby>を<ruby>渡す<rt>わたす</rt></ruby><ruby>前<rt>まえ</rt></ruby>にどうしますか。",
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
     "<ruby>身だしなみ<rt>みだしなみ</rt></ruby>、<ruby>姿勢<rt>しせい</rt></ruby>、<ruby>丁寧<rt>ていねい</rt></ruby>な<ruby>言葉遣い<rt>ことばづかい</rt></ruby>が<ruby>大切<rt>たいせつ</rt></ruby>です。",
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
     "<ruby>案内<rt>あんない</rt></ruby>には「チェックイン1<ruby>5時<rt>ごじ</rt></ruby>、チェックアウト<ruby>翌日<rt>よくじつ</rt></ruby>10<ruby>時<rt>とき</rt></ruby>」とあります。<ruby>通常<rt>つうじょう</rt></ruby>、<ruby>何<rt>なん</rt></ruby><ruby>時<rt>とき</rt></ruby>から<ruby>部屋<rt>へや</rt></ruby>を<ruby>使え<rt>つかえ</rt></ruby>ますか。",
     "The notice says check-in 15:00 and checkout 10:00 next day. When does normal room access start?"
    ],
    [
     "<ruby>午<rt>うま</rt></ruby><ruby>後<rt>あと</rt></ruby>3<ruby>時<rt>とき</rt></ruby>",
     "3 pm"
    ],
    [
     "<ruby>午前<rt>ごぜん</rt></ruby>10<ruby>時<rt>とき</rt></ruby>",
     "10 am"
    ],
    [
     "<ruby>午<rt>うま</rt></ruby><ruby>後<rt>あと</rt></ruby><ruby>5時<rt>ごじ</rt></ruby>",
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
     "<ruby>名前<rt>なまえ</rt></ruby>、もう<ruby>一<rt>いち</rt></ruby><ruby>回<rt>かい</rt></ruby>",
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
   ]
  ]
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
   ]
  ]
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
     "<ruby>合計<rt>ごうけい</rt></ruby>7600<ruby>円<rt>えん</rt></ruby>です。<ruby>一<rt>いち</rt></ruby><ruby>万<rt>まん</rt></ruby><ruby>円<rt>えん</rt></ruby><ruby>札<rt>さつ</rt></ruby>を<ruby>受け取り<rt>うけとり</rt></ruby>ました。お<ruby>釣り<rt>つり</rt></ruby>はいくらですか。",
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
   ]
  ]
 },
 {
  "title": [
   "<ruby>宿泊<rt>しゅくはく</rt></ruby>プランと<ruby>企画<rt>きかく</rt></ruby>",
   "Planning a stay"
  ],
  "p": "23–26",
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
   ]
  ]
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
   ]
  ]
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
   ]
  ],
  "q": [
   [
    [
     "<ruby>公式<rt>こうしき</rt></ruby>サイトには「<ruby>送迎<rt>そうげい</rt></ruby>は<ruby>午<rt>うま</rt></ruby><ruby>後<rt>あと</rt></ruby><ruby>5時<rt>ごじ</rt></ruby>」とありますが、<ruby>今月<rt>こんげつ</rt></ruby>から<ruby>午<rt>うま</rt></ruby><ruby>後<rt>あと</rt></ruby><ruby>4時<rt>よじ</rt></ruby>に<ruby>変わり<rt>かわり</rt></ruby>ました。まず<ruby>何を<rt>なにを</rt></ruby>しますか。",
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
   ]
  ]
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
   ]
  ]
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
     "<ruby>後<rt>あと</rt></ruby>ろから<ruby>急が<rt>いそが</rt></ruby>せる",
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
     "<ruby>尊敬<rt>そんけい</rt></ruby><ruby>語<rt>ご</rt></ruby>は<ruby>相手<rt>あいて</rt></ruby>の<ruby>動作<rt>どうさ</rt></ruby>に<ruby>使い<rt>つかい</rt></ruby>ます。<ruby>自分<rt>じぶん</rt></ruby>の<ruby>動作<rt>どうさ</rt></ruby>には<ruby>謙譲<rt>けんじょう</rt></ruby><ruby>語<rt>ご</rt></ruby>、<ruby>文<rt>ぶん</rt></ruby>の<ruby>最<rt>さい</rt></ruby><ruby>後<rt>あと</rt></ruby>には<ruby>丁寧<rt>ていねい</rt></ruby><ruby>語<rt>ご</rt></ruby>の「です」「ます」を<ruby>使え<rt>つかえ</rt></ruby>ます。",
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
     "<ruby>車いす<rt>くるまいす</rt></ruby>の<ruby>お客様<rt>おきゃくさま</rt></ruby>と<ruby>話す<rt>はなす</rt></ruby><ruby>時<rt>とき</rt></ruby>、<ruby>何<rt>なん</rt></ruby>に<ruby>気<rt>き</rt></ruby>をつけますか。",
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
     "<ruby>後<rt>あと</rt></ruby>ろから<ruby>押す<rt>おす</rt></ruby>",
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
     "<ruby>後<rt>あと</rt></ruby>ろから<ruby>大声<rt>おおごえ</rt></ruby>で<ruby>話す<rt>はなす</rt></ruby>",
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
   ]
  ]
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
     "<ruby>最<rt>さい</rt></ruby><ruby>後<rt>あと</rt></ruby>まで<ruby>聞き<rt>きき</rt></ruby>、<ruby>事実<rt>じじつ</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>して<ruby>上司<rt>じょうし</rt></ruby>に<ruby>報告<rt>ほうこく</rt></ruby>します。<ruby>自分<rt>じぶん</rt></ruby>だけで<ruby>決め<rt>きめ</rt></ruby>ません。",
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
     "<ruby>最<rt>さい</rt></ruby><ruby>後<rt>あと</rt></ruby>まで<ruby>丁寧<rt>ていねい</rt></ruby>に<ruby>対応<rt>たいおう</rt></ruby>し、<ruby>静か<rt>しずか</rt></ruby>に<ruby>受話器<rt>じゅわき</rt></ruby>を<ruby>置き<rt>おき</rt></ruby>ます。",
     "Stay courteous to the end and replace the handset gently."
    ]
   ],
   [
    [
     "<ruby>担当<rt>たんとう</rt></ruby><ruby>者<rt>しゃ</rt></ruby>がいません。<ruby>折り返し<rt>おりかえし</rt></ruby>の<ruby>電話<rt>でんわ</rt></ruby>に<ruby>必要<rt>ひつよう</rt></ruby>なメモはどれですか。",
     "The requested employee is away. Which note helps them call back?"
    ],
    [
     "<ruby>氏名<rt>しめい</rt></ruby>、<ruby>電話<rt>でんわ</rt></ruby><ruby>番号<rt>ばんごう</rt></ruby>、<ruby>用件<rt>ようけん</rt></ruby>、<ruby>希望<rt>きぼう</rt></ruby><ruby>時刻<rt>じこく</rt></ruby>",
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
     "<ruby>最<rt>さい</rt></ruby><ruby>後<rt>あと</rt></ruby>まで<ruby>聞く<rt>きく</rt></ruby>",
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
   ]
  ]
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
     "<ruby>食<rt>しょく</rt></ruby><ruby>後<rt>あと</rt></ruby>のコーヒー",
     "After-dinner coffee"
    ],
    [
     "メインの<ruby>前<rt>まえ</rt></ruby><ruby>後<rt>あと</rt></ruby>も<ruby>料理<rt>りょうり</rt></ruby>の<ruby>順番<rt>じゅんばん</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>して<ruby>配膳<rt>はいぜん</rt></ruby>します。",
     "Check the serving sequence before and after the main course."
    ]
   ]
  ]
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
     "<ruby>左<rt>ひだり</rt></ruby><ruby>手前<rt>てまえ</rt></ruby>",
     "Front left"
    ],
    [
     "<ruby>右<rt>みぎ</rt></ruby><ruby>手前<rt>てまえ</rt></ruby>",
     "Front right"
    ],
    [
     "<ruby>手前<rt>てまえ</rt></ruby>は<ruby>ご飯<rt>ごはん</rt></ruby>と<ruby>汁物<rt>しるもの</rt></ruby>、<ruby>奥<rt>おく</rt></ruby>におかずを<ruby>置き<rt>おき</rt></ruby>ます。",
     "Rice and soup go in front with dishes behind."
    ]
   ]
  ]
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
     "<ruby>時<rt>とき</rt></ruby><ruby>差<rt>さ</rt></ruby>ぼけ",
     "Jet lag"
    ],
    [
     "<ruby>命<rt>いのち</rt></ruby>に<ruby>関わる<rt>かかわる</rt></ruby>ことがあります。<ruby>緊急<rt>きんきゅう</rt></ruby><ruby>時<rt>とき</rt></ruby>はすぐ119<ruby>番<rt>ばん</rt></ruby>に<ruby>連絡<rt>れんらく</rt></ruby>し、<ruby>施設<rt>しせつ</rt></ruby>の<ruby>手順<rt>てじゅん</rt></ruby>に<ruby>従い<rt>したがい</rt></ruby>ます。",
     "It can be life-threatening. In emergencies call 119 immediately and follow facility procedures."
    ]
   ]
  ]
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
     "<ruby>売店<rt>ばいてん</rt></ruby>の<ruby>営業<rt>えいぎょう</rt></ruby><ruby>時間<rt>じかん</rt></ruby>",
     "Shop hours"
    ],
    [
     "<ruby>別<rt>べつ</rt></ruby>の<ruby>道<rt>みち</rt></ruby>も<ruby>案内<rt>あんない</rt></ruby>できるようにします。<ruby>火災<rt>かさい</rt></ruby><ruby>報知<rt>ほうち</rt></ruby><ruby>器<rt>き</rt></ruby>や<ruby>消火<rt>しょうか</rt></ruby><ruby>器<rt>き</rt></ruby>の<ruby>場所<rt>ばしょ</rt></ruby>と<ruby>使い<rt>つかい</rt></ruby><ruby>方<rt>かた</rt></ruby>も<ruby>覚え<rt>おぼえ</rt></ruby>ます。",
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
   ]
  ]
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
     "<ruby>火災<rt>かさい</rt></ruby><ruby>時<rt>とき</rt></ruby>、119<ruby>番<rt>ばん</rt></ruby>に<ruby>伝える<rt>つたえる</rt></ruby><ruby>情報<rt>じょうほう</rt></ruby>はどれですか。",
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
   13
  ]
 }
]