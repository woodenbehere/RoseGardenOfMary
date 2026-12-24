/* The mysteries, their fruits, and the Scriptural Rosary verses (Douay-Rheims and World English Bible) */
// Each mystery: [name, fruit of the mystery]
const MYSTERIES = {
  Joyful: [
    ['The Annunciation', 'For the love of humility'],
    ['The Visitation', 'For charity toward my neighbor'],
    ['The Nativity', 'For love of God'],
    ['The Presentation', 'For a spirit of sacrifice'],
    ['Finding in the Temple', 'For zeal for the glory of God'],
  ],
  Sorrowful: [
    ['Agony in the Garden', 'For true repentance for my sins'],
    ['Scourging at the Pillar', 'For a spirit of mortification'],
    ['Crowning with Thorns', 'For moral courage'],
    ['Carrying of the Cross', 'For the virtue of patience'],
    ['The Crucifixion', 'For the grace of final perseverance'],
  ],
  Glorious: [
    ['The Resurrection', 'For a strong faith'],
    ['The Ascension', 'For the virtue of hope'],
    ['The Descent of the Holy Spirit', 'For zeal for the glory of God'],
    ['The Assumption', 'For the grace of a happy death'],
    ['The Coronation of the B.V.M.', 'For a greater love for Mary'],
  ],
  Luminous: [
    ['The Baptism of Jesus', 'For living my Baptismal Promises'],
    ['The Miracle at Cana', 'For doing whatever Jesus says'],
    ['Proclamation of the Kingdom', 'For seeking God’s forgiveness'],
    ['The Transfiguration', 'For becoming a new person in Christ'],
    ['Institution of the Eucharist', 'For active participation at Mass'],
  ],
};
// Scriptural Rosary: one verse before each Hail Mary (Douay-Rheims)
const MYSTERY_VERSES = {
  'Joyful': [
    [
      [
        'Luke 1:26-27',
        'The angel Gabriel was sent from God into a city of Galilee, called Nazareth, to a virgin espoused to a man whose name was Joseph… and the virgin’s name was Mary.',
      ],
      ['Luke 1:28', 'Hail, full of grace, the Lord is with thee: blessed art thou among women.'],
      [
        'Luke 1:29',
        'Who having heard, was troubled at his saying, and thought with herself what manner of salutation this should be.',
      ],
      ['Luke 1:30', 'Fear not, Mary, for thou hast found grace with God.'],
      [
        'Luke 1:31',
        'Behold thou shalt conceive in thy womb, and shalt bring forth a son; and thou shalt call his name Jesus.',
      ],
      ['Luke 1:32', 'He shall be great, and shall be called the Son of the most High.'],
      ['Luke 1:34', 'How shall this be done, because I know not man?'],
      ['Luke 1:35', 'The Holy Ghost shall come upon thee, and the power of the most High shall overshadow thee.'],
      ['Luke 1:37', 'Because no word shall be impossible with God.'],
      ['Luke 1:38', 'Behold the handmaid of the Lord; be it done to me according to thy word.'],
    ],
    [
      ['Luke 1:39', 'Mary rising up in those days, went into the hill country with haste into a city of Juda.'],
      ['Luke 1:40', 'And she entered into the house of Zachary, and saluted Elizabeth.'],
      [
        'Luke 1:41',
        'When Elizabeth heard the salutation of Mary, the infant leaped in her womb. And Elizabeth was filled with the Holy Ghost.',
      ],
      ['Luke 1:42', 'Blessed art thou among women, and blessed is the fruit of thy womb.'],
      ['Luke 1:43', 'And whence is this to me, that the mother of my Lord should come to me?'],
      [
        'Luke 1:45',
        'Blessed art thou that hast believed, because those things shall be accomplished that were spoken to thee by the Lord.',
      ],
      ['Luke 1:46-47', 'My soul doth magnify the Lord. And my spirit hath rejoiced in God my Saviour.'],
      [
        'Luke 1:48',
        'Because he hath regarded the humility of his handmaid; for behold from henceforth all generations shall call me blessed.',
      ],
      ['Luke 1:49', 'Because he that is mighty, hath done great things to me; and holy is his name.'],
      ['Luke 1:56', 'And Mary abode with her about three months; and she returned to her own house.'],
    ],
    [
      ['Luke 2:1', 'There went out a decree from Caesar Augustus, that the whole world should be enrolled.'],
      [
        'Luke 2:4-5',
        'Joseph also went up from Galilee… into the city of David, which is called Bethlehem… to be enrolled with Mary his espoused wife, who was with child.',
      ],
      [
        'Luke 2:7',
        'She brought forth her firstborn son, and wrapped him up in swaddling clothes, and laid him in a manger; because there was no room for them in the inn.',
      ],
      [
        'Luke 2:8',
        'There were in the same country shepherds watching, and keeping the night watches over their flock.',
      ],
      ['Luke 2:10', 'Fear not; for, behold, I bring you good tidings of great joy, that shall be to all the people.'],
      ['Luke 2:11', 'For, this day, is born to you a Saviour, who is Christ the Lord, in the city of David.'],
      ['Luke 2:14', 'Glory to God in the highest; and on earth peace to men of good will.'],
      ['Luke 2:16', 'They came with haste; and they found Mary and Joseph, and the infant lying in the manger.'],
      [
        'Matthew 2:11',
        'Entering into the house, they found the child with Mary his mother, and falling down they adored him.',
      ],
      ['Luke 2:19', 'But Mary kept all these words, pondering them in her heart.'],
    ],
    [
      ['Luke 2:22', 'They carried him to Jerusalem, to present him to the Lord.'],
      ['Luke 2:23', 'Every male opening the womb shall be called holy to the Lord.'],
      ['Luke 2:24', 'And to offer a sacrifice… a pair of turtledoves, or two young pigeons.'],
      [
        'Luke 2:25',
        'There was a man in Jerusalem named Simeon, and this man was just and devout, waiting for the consolation of Israel.',
      ],
      [
        'Luke 2:26',
        'He had received an answer from the Holy Ghost, that he should not see death, before he had seen the Christ of the Lord.',
      ],
      ['Luke 2:28', 'He also took him into his arms, and blessed God.'],
      [
        'Luke 2:29-30',
        'Now thou dost dismiss thy servant, O Lord, according to thy word in peace; because my eyes have seen thy salvation.',
      ],
      ['Luke 2:32', 'A light to the revelation of the Gentiles, and the glory of thy people Israel.'],
      [
        'Luke 2:34',
        'Behold this child is set for the fall, and for the resurrection of many in Israel, and for a sign which shall be contradicted.',
      ],
      ['Luke 2:35', 'And thy own soul a sword shall pierce, that, out of many hearts, thoughts may be revealed.'],
    ],
    [
      ['Luke 2:41', 'His parents went every year to Jerusalem, at the solemn day of the pasch.'],
      [
        'Luke 2:42-43',
        'When he was twelve years old, they going up into Jerusalem, according to the custom of the feast, and having fulfilled the days, when they returned…',
      ],
      ['Luke 2:43', 'The child Jesus remained in Jerusalem; and his parents knew it not.'],
      [
        'Luke 2:44',
        'Thinking that he was in the company, they came a day’s journey, and sought him among their kinsfolks and acquaintance.',
      ],
      ['Luke 2:45', 'And not finding him, they returned into Jerusalem, seeking him.'],
      [
        'Luke 2:46',
        'After three days, they found him in the temple, sitting in the midst of the doctors, hearing them, and asking them questions.',
      ],
      ['Luke 2:47', 'And all that heard him were astonished at his wisdom and his answers.'],
      ['Luke 2:48', 'Son, why hast thou done so to us? behold thy father and I have sought thee sorrowing.'],
      ['Luke 2:49', 'Did you not know, that I must be about my father’s business?'],
      [
        'Luke 2:51-52',
        'He went down with them, and came to Nazareth, and was subject to them… And Jesus advanced in wisdom, and age, and grace with God and men.',
      ],
    ],
  ],
  'Sorrowful': [
    [
      [
        'Matthew 26:36',
        'Jesus came with them into a country place which is called Gethsemani… Sit you here, till I go yonder and pray.',
      ],
      ['Matthew 26:37', 'He began to grow sorrowful and to be sad.'],
      ['Matthew 26:38', 'My soul is sorrowful even unto death: stay you here, and watch with me.'],
      [
        'Matthew 26:39',
        'My Father, if it be possible, let this chalice pass from me. Nevertheless not as I will, but as thou wilt.',
      ],
      ['Luke 22:43', 'And there appeared to him an angel from heaven, strengthening him.'],
      [
        'Luke 22:44',
        'Being in an agony, he prayed the longer. And his sweat became as drops of blood, trickling down upon the ground.',
      ],
      ['Matthew 26:40', 'What? Could you not watch one hour with me?'],
      [
        'Matthew 26:41',
        'Watch ye, and pray that ye enter not into temptation. The spirit indeed is willing, but the flesh weak.',
      ],
      ['Matthew 26:42', 'My Father, if this chalice may not pass away, but I must drink it, thy will be done.'],
      ['Luke 22:48', 'Judas, dost thou betray the Son of man with a kiss?'],
    ],
    [
      [
        'Matthew 27:1',
        'When morning was come, all the chief priests and ancients of the people took counsel against Jesus, that they might put him to death.',
      ],
      ['Mark 15:1', 'Binding Jesus, they led him away, and delivered him to Pilate.'],
      ['John 18:33', 'Art thou the king of the Jews?'],
      ['John 18:36', 'My kingdom is not of this world.'],
      [
        'John 18:37',
        'For this was I born, and for this came I into the world; that I should give testimony to the truth.',
      ],
      ['John 18:38', 'Pilate saith to him: What is truth?… I find no cause in him.'],
      ['Matthew 27:22', 'What shall I do then with Jesus that is called Christ? They say all: Let him be crucified.'],
      ['John 19:1', 'Then therefore, Pilate took Jesus, and scourged him.'],
      [
        'Isaias 53:5',
        'He was wounded for our iniquities, he was bruised for our sins… and by his bruises we are healed.',
      ],
      [
        'Isaias 53:7',
        'He was offered because it was his own will, and he opened not his mouth: he shall be led as a sheep to the slaughter.',
      ],
    ],
    [
      [
        'Matthew 27:27',
        'The soldiers of the governor taking Jesus into the hall, gathered together unto him the whole band.',
      ],
      ['Matthew 27:28', 'And stripping him, they put a scarlet cloak about him.'],
      ['Matthew 27:29', 'Platting a crown of thorns, they put it upon his head, and a reed in his right hand.'],
      ['Matthew 27:29', 'And bowing the knee before him, they mocked him, saying: Hail, king of the Jews.'],
      ['Matthew 27:30', 'And spitting upon him, they took the reed, and struck his head.'],
      [
        'John 19:5',
        'Jesus therefore came forth, bearing the crown of thorns and the purple garment. And he saith to them: Behold the Man.',
      ],
      ['John 19:6', 'When the chief priests… had seen him, they cried out, saying: Crucify him, crucify him.'],
      ['John 19:15', 'We have no king but Caesar.'],
      ['Isaias 53:3', 'Despised, and the most abject of men, a man of sorrows, and acquainted with infirmity.'],
      ['John 19:16', 'Then therefore he delivered him to them to be crucified.'],
    ],
    [
      ['John 19:17', 'Bearing his own cross, he went forth to that place which is called Calvary.'],
      ['Matthew 16:24', 'If any man will come after me, let him deny himself, and take up his cross, and follow me.'],
      ['Luke 23:26', 'They laid hold of one Simon of Cyrene… and they laid the cross on him to carry after Jesus.'],
      ['Luke 23:27', 'There followed him a great multitude of people, and of women, who bewailed and lamented him.'],
      ['Luke 23:28', 'Daughters of Jerusalem, weep not over me; but weep for yourselves, and for your children.'],
      ['Matthew 11:28', 'Come to me, all you that labour, and are burdened, and I will refresh you.'],
      ['Matthew 11:29', 'Take up my yoke upon you, and learn of me, because I am meek, and humble of heart.'],
      ['Matthew 11:30', 'For my yoke is sweet and my burden light.'],
      ['Isaias 53:4', 'Surely he hath borne our infirmities and carried our sorrows.'],
      ['Luke 23:32', 'And there were also two other malefactors led with him to be put to death.'],
    ],
    [
      ['Luke 23:33', 'When they were come to the place which is called Calvary, they crucified him there.'],
      ['Luke 23:34', 'Father, forgive them, for they know not what they do.'],
      ['Luke 23:42', 'Lord, remember me when thou shalt come into thy kingdom.'],
      ['Luke 23:43', 'Amen I say to thee, this day thou shalt be with me in paradise.'],
      ['John 19:25', 'Now there stood by the cross of Jesus, his mother.'],
      ['John 19:26', 'Woman, behold thy son.'],
      ['John 19:27', 'After that, he saith to the disciple: Behold thy mother.'],
      ['Matthew 27:46', 'My God, my God, why hast thou forsaken me?'],
      ['Luke 23:46', 'Father, into thy hands I commend my spirit.'],
      ['John 19:30', 'It is consummated. And bowing his head, he gave up the ghost.'],
    ],
  ],
  'Glorious': [
    [
      [
        'Mark 16:2',
        'Very early in the morning, the first day of the week, they come to the sepulchre, the sun being now risen.',
      ],
      ['Mark 16:3', 'Who shall roll us back the stone from the door of the sepulchre?'],
      [
        'Matthew 28:2',
        'An angel of the Lord descended from heaven, and coming, rolled back the stone, and sat upon it.',
      ],
      ['Matthew 28:5', 'Fear not you; for I know that you seek Jesus who was crucified.'],
      ['Matthew 28:6', 'He is not here, for he is risen, as he said.'],
      ['Matthew 28:7', 'Go quickly, and tell ye his disciples that he is risen.'],
      ['John 20:16', 'Jesus saith to her: Mary. She turning, saith to him: Rabboni.'],
      ['John 20:19', 'Jesus came and stood in the midst, and said to them: Peace be to you.'],
      ['John 20:28', 'My Lord, and my God.'],
      ['John 20:29', 'Blessed are they that have not seen, and have believed.'],
    ],
    [
      [
        'Acts 1:3',
        'He shewed himself alive after his passion, by many proofs, for forty days appearing to them, and speaking of the kingdom of God.',
      ],
      ['Matthew 28:18', 'All power is given to me in heaven and in earth.'],
      [
        'Matthew 28:19',
        'Going therefore, teach ye all nations; baptizing them in the name of the Father, and of the Son, and of the Holy Ghost.',
      ],
      ['Mark 16:16', 'He that believeth and is baptized, shall be saved.'],
      ['Matthew 28:20', 'Behold I am with you all days, even to the consummation of the world.'],
      [
        'Acts 1:8',
        'You shall receive the power of the Holy Ghost coming upon you, and you shall be witnesses unto me.',
      ],
      ['Acts 1:9', 'While they looked on, he was raised up: and a cloud received him out of their sight.'],
      ['Mark 16:19', 'He was taken up into heaven, and sitteth on the right hand of God.'],
      [
        'Acts 1:11',
        'This Jesus who is taken up from you into heaven, shall so come, as you have seen him going into heaven.',
      ],
      ['John 14:2', 'In my Father’s house there are many mansions… I go to prepare a place for you.'],
    ],
    [
      ['Acts 1:14', 'All these were persevering with one mind in prayer with the women, and Mary the mother of Jesus.'],
      ['Acts 2:1', 'When the days of the Pentecost were accomplished, they were all together in one place.'],
      ['Acts 2:2', 'Suddenly there came a sound from heaven, as of a mighty wind coming.'],
      ['Acts 2:3', 'There appeared to them parted tongues as it were of fire, and it sat upon every one of them.'],
      ['Acts 2:4', 'They were all filled with the Holy Ghost, and they began to speak with divers tongues.'],
      [
        'John 14:26',
        'The Paraclete, the Holy Ghost, whom the Father will send in my name, he will teach you all things.',
      ],
      ['John 14:27', 'Peace I leave with you, my peace I give unto you.'],
      [
        'Acts 2:38',
        'Do penance, and be baptized every one of you in the name of Jesus Christ, for the remission of your sins: and you shall receive the gift of the Holy Ghost.',
      ],
      ['Acts 2:41', 'There were added in that day about three thousand souls.'],
      [
        'Galatians 5:22',
        'The fruit of the Spirit is, charity, joy, peace, patience, benignity, goodness, longanimity.',
      ],
    ],
    [
      ['Genesis 3:15', 'I will put enmities between thee and the woman… she shall crush thy head.'],
      ['Psalm 44:11', 'Hearken, O daughter, and see, and incline thy ear.'],
      ['Canticle 2:10', 'Arise, make haste, my love, my dove, my beautiful one, and come.'],
      ['Canticle 4:7', 'Thou art all fair, O my love, and there is not a spot in thee.'],
      ['Canticle 6:9', 'Who is she that cometh forth as the morning rising, fair as the moon, bright as the sun?'],
      [
        'Judith 15:10',
        'Thou art the glory of Jerusalem, thou art the joy of Israel, thou art the honour of our people.',
      ],
      ['Psalm 131:8', 'Arise, O Lord, into thy resting place: thou and the ark, which thou hast sanctified.'],
      [
        'Apocalypse 11:19',
        'The temple of God was opened in heaven: and the ark of his testament was seen in his temple.',
      ],
      [
        '1 Corinthians 15:22-23',
        'As in Adam all die, so also in Christ all shall be made alive. But every one in his own order.',
      ],
      ['1 Corinthians 15:54', 'Death is swallowed up in victory.'],
    ],
    [
      [
        'Apocalypse 12:1',
        'A great sign appeared in heaven: A woman clothed with the sun, and the moon under her feet, and on her head a crown of twelve stars.',
      ],
      ['Psalm 44:10', 'The queen stood on thy right hand, in gilded clothing; surrounded with variety.'],
      ['3 Kings 2:19', 'A throne was set for the king’s mother, and she sat on his right hand.'],
      ['Luke 1:52', 'He hath put down the mighty from their seat, and hath exalted the humble.'],
      ['Ecclesiasticus 24:24', 'I am the mother of fair love, and of fear, and of knowledge, and of holy hope.'],
      ['Proverbs 8:35', 'He that shall find me, shall find life, and shall have salvation from the Lord.'],
      ['Apocalypse 2:10', 'Be thou faithful until death: and I will give thee the crown of life.'],
      [
        '2 Timothy 4:8',
        'There is laid up for me a crown of justice, which the Lord the just judge will render to me in that day.',
      ],
      [
        'Romans 8:18',
        'The sufferings of this time are not worthy to be compared with the glory to come, that shall be revealed in us.',
      ],
      [
        '1 Corinthians 2:9',
        'Eye hath not seen, nor ear heard, neither hath it entered into the heart of man, what things God hath prepared for them that love him.',
      ],
    ],
  ],
  'Luminous': [
    [
      [
        'Matthew 3:1-2',
        'John the Baptist came preaching in the desert of Judea, saying: Do penance: for the kingdom of heaven is at hand.',
      ],
      ['Matthew 3:3', 'Prepare ye the way of the Lord, make straight his paths.'],
      [
        'Matthew 3:11',
        'I indeed baptize you in water unto penance, but he that shall come after me, is mightier than I.',
      ],
      ['Matthew 3:13', 'Then cometh Jesus from Galilee to the Jordan, unto John, to be baptized by him.'],
      ['Matthew 3:14', 'I ought to be baptized by thee, and comest thou to me?'],
      ['Matthew 3:15', 'Suffer it to be so now. For so it becometh us to fulfil all justice.'],
      [
        'Matthew 3:16',
        'The heavens were opened to him: and he saw the Spirit of God descending as a dove, and coming upon him.',
      ],
      ['Matthew 3:17', 'This is my beloved Son, in whom I am well pleased.'],
      ['John 1:29', 'Behold the Lamb of God, behold him who taketh away the sin of the world.'],
      ['John 3:5', 'Unless a man be born again of water and the Holy Ghost, he cannot enter into the kingdom of God.'],
    ],
    [
      ['John 2:1', 'There was a marriage in Cana of Galilee: and the mother of Jesus was there.'],
      ['John 2:2', 'And Jesus also was invited, and his disciples, to the marriage.'],
      ['John 2:3', 'The wine failing, the mother of Jesus saith to him: They have no wine.'],
      ['John 2:4', 'Woman, what is that to me and to thee? my hour is not yet come.'],
      ['John 2:5', 'Whatsoever he shall say to you, do ye.'],
      ['John 2:6', 'Now there were set there six waterpots of stone.'],
      ['John 2:7', 'Fill the waterpots with water. And they filled them up to the brim.'],
      ['John 2:8', 'Draw out now, and carry to the chief steward of the feast.'],
      ['John 2:10', 'Thou hast kept the good wine until now.'],
      [
        'John 2:11',
        'This beginning of miracles did Jesus in Cana of Galilee; and manifested his glory, and his disciples believed in him.',
      ],
    ],
    [
      ['Mark 1:15', 'The time is accomplished, and the kingdom of God is at hand: repent, and believe the gospel.'],
      ['Matthew 5:3', 'Blessed are the poor in spirit: for theirs is the kingdom of heaven.'],
      ['Matthew 5:5', 'Blessed are they that mourn: for they shall be comforted.'],
      ['Matthew 5:7', 'Blessed are the merciful: for they shall obtain mercy.'],
      ['Matthew 5:8', 'Blessed are the clean of heart: for they shall see God.'],
      ['Matthew 5:9', 'Blessed are the peacemakers: for they shall be called the children of God.'],
      [
        'Matthew 6:33',
        'Seek ye therefore first the kingdom of God, and his justice, and all these things shall be added unto you.',
      ],
      ['Mark 2:5', 'Son, thy sins are forgiven thee.'],
      ['Luke 15:7', 'There shall be joy in heaven upon one sinner that doth penance.'],
      ['John 20:23', 'Whose sins you shall forgive, they are forgiven them.'],
    ],
    [
      [
        'Matthew 17:1',
        'Jesus taketh unto him Peter and James, and John his brother, and bringeth them up into a high mountain apart.',
      ],
      ['Luke 9:29', 'Whilst he prayed, the shape of his countenance was altered.'],
      ['Matthew 17:2', 'His face did shine as the sun: and his garments became white as snow.'],
      ['Matthew 17:3', 'And behold there appeared to them Moses and Elias talking with him.'],
      ['Matthew 17:4', 'Lord, it is good for us to be here.'],
      [
        'Matthew 17:5',
        'A bright cloud overshadowed them. And lo, a voice out of the cloud, saying: This is my most beloved Son, in whom I am well pleased: hear ye him.',
      ],
      ['Matthew 17:6', 'The disciples hearing, fell upon their face, and were very much afraid.'],
      ['Matthew 17:7', 'Arise, and fear not.'],
      ['Matthew 17:8', 'They lifting up their eyes saw no one but only Jesus.'],
      [
        '2 Corinthians 5:17',
        'If then any be in Christ a new creature, the old things are passed away, behold all things are made new.',
      ],
    ],
    [
      ['John 13:1', 'Having loved his own who were in the world, he loved them unto the end.'],
      ['Luke 22:15', 'With desire I have desired to eat this pasch with you, before I suffer.'],
      [
        'Matthew 26:26',
        'Jesus took bread, and blessed, and broke: and gave to his disciples, and said: Take ye, and eat. This is my body.',
      ],
      [
        'Matthew 26:27-28',
        'Taking the chalice, he gave thanks… saying: Drink ye all of this. For this is my blood of the new testament.',
      ],
      ['Luke 22:19', 'Do this for a commemoration of me.'],
      ['John 6:35', 'I am the bread of life: he that cometh to me shall not hunger.'],
      [
        'John 6:52',
        'I am the living bread which came down from heaven. If any man eat of this bread, he shall live for ever.',
      ],
      ['John 6:57', 'He that eateth my flesh, and drinketh my blood, abideth in me, and I in him.'],
      [
        '1 Corinthians 11:26',
        'As often as you shall eat this bread, and drink the chalice, you shall shew the death of the Lord, until he come.',
      ],
      [
        'Luke 24:30-31',
        'He took bread, and blessed, and brake, and gave to them. And their eyes were opened, and they knew him.',
      ],
    ],
  ],
};
// Scriptural Rosary in the World English Bible (public domain), same order as above.
// Where a verse is null the Douay-Rheims verse is shown instead.
const MYSTERY_VERSES_WEB = {
  'Joyful': [
    [
      [
        'Luke 1:26-27',
        'Now in the sixth month, the angel Gabriel was sent from God to a city of Galilee, named Nazareth, to a virgin pledged to be married to a man whose name was Joseph, of David’s house. The virgin’s name was Mary.',
      ],
      [
        'Luke 1:28',
        'Having come in, the angel said to her, “Rejoice, you highly favored one! The Lord is with you. Blessed are you among women!”',
      ],
      [
        'Luke 1:29',
        'But when she saw him, she was greatly troubled at the saying, and considered what kind of salutation this might be.',
      ],
      ['Luke 1:30', 'The angel said to her, “Don’t be afraid, Mary, for you have found favor with God.'],
      ['Luke 1:31', 'Behold, you will conceive in your womb, and give birth to a son, and will call his name ‘Jesus.’'],
      [
        'Luke 1:32',
        'He will be great, and will be called the Son of the Most High. The Lord God will give him the throne of his father, David,',
      ],
      ['Luke 1:34', 'Mary said to the angel, “How can this be, seeing I am a virgin?”'],
      [
        'Luke 1:35',
        'The angel answered her, “The Holy Spirit will come on you, and the power of the Most High will overshadow you. Therefore also the holy one who is born from you will be called the Son of God.',
      ],
      ['Luke 1:37', 'For nothing spoken by God is impossible.”'],
      [
        'Luke 1:38',
        'Mary said, “Behold, the servant of the Lord; let it be done to me according to your word.” The angel departed from her.',
      ],
    ],
    [
      ['Luke 1:39', 'Mary arose in those days and went into the hill country with haste, into a city of Judah,'],
      ['Luke 1:40', 'and entered into the house of Zacharias and greeted Elizabeth.'],
      [
        'Luke 1:41',
        'When Elizabeth heard Mary’s greeting, the baby leaped in her womb, and Elizabeth was filled with the Holy Spirit.',
      ],
      [
        'Luke 1:42',
        'She called out with a loud voice, and said, “Blessed are you among women, and blessed is the fruit of your womb!',
      ],
      ['Luke 1:43', 'Why am I so favored, that the mother of my Lord should come to me?'],
      [
        'Luke 1:45',
        'Blessed is she who believed, for there will be a fulfillment of the things which have been spoken to her from the Lord!”',
      ],
      ['Luke 1:46-47', 'Mary said, “My soul magnifies the Lord. My spirit has rejoiced in God my Savior,'],
      [
        'Luke 1:48',
        'for he has looked at the humble state of his servant. For behold, from now on, all generations will call me blessed.',
      ],
      ['Luke 1:49', 'For he who is mighty has done great things for me. Holy is his name.'],
      ['Luke 1:56', 'Mary stayed with her about three months, and then returned to her house.'],
    ],
    [
      ['Luke 2:1', 'Now in those days, a decree went out from Caesar Augustus that all the world should be enrolled.'],
      [
        'Luke 2:4-5',
        'Joseph also went up from Galilee, out of the city of Nazareth, into Judea, to David’s city, which is called Bethlehem, because he was of the house and family of David; to enroll himself with Mary, who was pledged to be married to him as wife, being pregnant.',
      ],
      [
        'Luke 2:7',
        'She gave birth to her firstborn son. She wrapped him in bands of cloth, and laid him in a feeding trough, because there was no room for them in the inn.',
      ],
      [
        'Luke 2:8',
        'There were shepherds in the same country staying in the field, and keeping watch by night over their flock.',
      ],
      [
        'Luke 2:10',
        'The angel said to them, “Don’t be afraid, for behold, I bring you good news of great joy which will be to all the people.',
      ],
      ['Luke 2:11', 'For there is born to you today, in David’s city, a Savior, who is Christ the Lord.'],
      ['Luke 2:14', '“Glory to God in the highest, on earth peace, good will toward men.”'],
      [
        'Luke 2:16',
        'They came with haste, and found both Mary and Joseph, and the baby was lying in the feeding trough.',
      ],
      [
        'Matthew 2:11',
        'They came into the house and saw the young child with Mary, his mother, and they fell down and worshiped him. Opening their treasures, they offered to him gifts: gold, frankincense, and myrrh.',
      ],
      ['Luke 2:19', 'But Mary kept all these sayings, pondering them in her heart.'],
    ],
    [
      [
        'Luke 2:22',
        'When the days of their purification according to the law of Moses were fulfilled, they brought him up to Jerusalem, to present him to the Lord',
      ],
      [
        'Luke 2:23',
        '(as it is written in the law of the Lord, “Every male who opens the womb shall be called holy to the Lord”),',
      ],
      [
        'Luke 2:24',
        'and to offer a sacrifice according to that which is said in the law of the Lord, “A pair of turtledoves, or two young pigeons.”',
      ],
      [
        'Luke 2:25',
        'Behold, there was a man in Jerusalem whose name was Simeon. This man was righteous and devout, looking for the consolation of Israel, and the Holy Spirit was on him.',
      ],
      [
        'Luke 2:26',
        'It had been revealed to him by the Holy Spirit that he should not see death before he had seen the Lord’s Christ.',
      ],
      ['Luke 2:28', 'then he received him into his arms, and blessed God, and said,'],
      [
        'Luke 2:29-30',
        '“Now you are releasing your servant, Master, according to your word, in peace; for my eyes have seen your salvation,',
      ],
      ['Luke 2:32', 'a light for revelation to the nations, and the glory of your people Israel.”'],
      [
        'Luke 2:34',
        'and Simeon blessed them, and said to Mary, his mother, “Behold, this child is set for the falling and the rising of many in Israel, and for a sign which is spoken against.',
      ],
      [
        'Luke 2:35',
        'Yes, a sword will pierce through your own soul, that the thoughts of many hearts may be revealed.”',
      ],
    ],
    [
      ['Luke 2:41', 'His parents went every year to Jerusalem at the feast of the Passover.'],
      [
        'Luke 2:42-43',
        'When he was twelve years old, they went up to Jerusalem according to the custom of the feast, and when they had fulfilled the days, as they were returning…',
      ],
      ['Luke 2:43', 'The boy Jesus stayed behind in Jerusalem. Joseph and his mother didn’t know it.'],
      [
        'Luke 2:44',
        'but supposing him to be in the company, they went a day’s journey, and they looked for him among their relatives and acquaintances.',
      ],
      ['Luke 2:45', 'When they didn’t find him, they returned to Jerusalem, looking for him.'],
      [
        'Luke 2:46',
        'After three days they found him in the temple, sitting in the middle of the teachers, both listening to them, and asking them questions.',
      ],
      ['Luke 2:47', 'All who heard him were amazed at his understanding and his answers.'],
      [
        'Luke 2:48',
        'When they saw him, they were astonished, and his mother said to him, “Son, why have you treated us this way? Behold, your father and I were anxiously looking for you.”',
      ],
      [
        'Luke 2:49',
        'He said to them, “Why were you looking for me? Didn’t you know that I must be in my Father’s house?”',
      ],
      [
        'Luke 2:51-52',
        'And he went down with them, and came to Nazareth. He was subject to them, and his mother kept all these sayings in her heart. And Jesus increased in wisdom and stature, and in favor with God and men.',
      ],
    ],
  ],
  'Sorrowful': [
    [
      [
        'Matthew 26:36',
        'Then Jesus came with them to a place called Gethsemane, and said to his disciples, “Sit here, while I go there and pray.”',
      ],
      [
        'Matthew 26:37',
        'He took with him Peter and the two sons of Zebedee, and began to be sorrowful and severely troubled.',
      ],
      [
        'Matthew 26:38',
        'Then he said to them, “My soul is exceedingly sorrowful, even to death. Stay here, and watch with me.”',
      ],
      [
        'Matthew 26:39',
        'He went forward a little, fell on his face, and prayed, saying, “My Father, if it is possible, let this cup pass away from me; nevertheless, not what I desire, but what you desire.”',
      ],
      ['Luke 22:43', 'An angel from heaven appeared to him, strengthening him.'],
      [
        'Luke 22:44',
        'Being in agony he prayed more earnestly. His sweat became like great drops of blood falling down on the ground.',
      ],
      [
        'Matthew 26:40',
        'He came to the disciples, and found them sleeping, and said to Peter, “What, couldn’t you watch with me for one hour?',
      ],
      [
        'Matthew 26:41',
        'Watch and pray, that you don’t enter into temptation. The spirit indeed is willing, but the flesh is weak.”',
      ],
      [
        'Matthew 26:42',
        'Again, a second time he went away, and prayed, saying, “My Father, if this cup can’t pass away from me unless I drink it, your desire be done.”',
      ],
      ['Luke 22:48', 'But Jesus said to him, “Judas, do you betray the Son of Man with a kiss?”'],
    ],
    [
      [
        'Matthew 27:1',
        'Now when morning had come, all the chief priests and the elders of the people took counsel against Jesus to put him to death:',
      ],
      [
        'Mark 15:1',
        'Immediately in the morning the chief priests, with the elders and scribes, and the whole council, held a consultation, and bound Jesus, and carried him away, and delivered him up to Pilate.',
      ],
      [
        'John 18:33',
        'Pilate therefore entered again into the Praetorium, called Jesus, and said to him, “Are you the King of the Jews?”',
      ],
      [
        'John 18:36',
        'Jesus answered, “My Kingdom is not of this world. If my Kingdom were of this world, then my servants would fight, that I wouldn’t be delivered to the Jews. But now my Kingdom is not from here.”',
      ],
      [
        'John 18:37',
        'Pilate therefore said to him, “Are you a king then?” Jesus answered, “You say that I am a king. For this reason I have been born, and for this reason I have come into the world, that I should testify to the truth. Everyone who is of the truth listens to my voice.”',
      ],
      [
        'John 18:38',
        'Pilate said to him, “What is truth?” When he had said this, he went out again to the Jews, and said to them, “I find no basis for a charge against him.',
      ],
      [
        'Matthew 27:22',
        'Pilate said to them, “What then shall I do to Jesus, who is called Christ?” They all said to him, “Let him be crucified!”',
      ],
      ['John 19:1', 'So Pilate then took Jesus, and flogged him.'],
      [
        'Isaiah 53:5',
        'But he was pierced for our transgressions. He was crushed for our iniquities. The punishment that brought our peace was on him; and by his wounds we are healed.',
      ],
      [
        'Isaiah 53:7',
        'He was oppressed, yet when he was afflicted he didn’t open his mouth. As a lamb that is led to the slaughter, and as a sheep that before its shearers is silent, so he didn’t open his mouth.',
      ],
    ],
    [
      [
        'Matthew 27:27',
        'Then the governor’s soldiers took Jesus into the Praetorium, and gathered the whole garrison together against him.',
      ],
      ['Matthew 27:28', 'They stripped him, and put a scarlet robe on him.'],
      ['Matthew 27:29', 'They braided a crown of thorns and put it on his head, and a reed in his right hand.'],
      ['Matthew 27:29', 'They kneeled down before him, and mocked him, saying, “Hail, King of the Jews!”'],
      ['Matthew 27:30', 'They spat on him, and took the reed and struck him on the head.'],
      [
        'John 19:5',
        'Jesus therefore came out, wearing the crown of thorns and the purple garment. Pilate said to them, “Behold, the man!”',
      ],
      [
        'John 19:6',
        'When therefore the chief priests and the officers saw him, they shouted, saying, “Crucify! Crucify!” Pilate said to them, “Take him yourselves, and crucify him, for I find no basis for a charge against him.”',
      ],
      [
        'John 19:15',
        'They cried out, “Away with him! Away with him! Crucify him!” Pilate said to them, “Shall I crucify your King?” The chief priests answered, “We have no king but Caesar!”',
      ],
      [
        'Isaiah 53:3',
        'He was despised, and rejected by men; a man of suffering, and acquainted with disease. He was despised as one from whom men hide their face; and we didn’t respect him.',
      ],
      ['John 19:16', 'So then he delivered him to them to be crucified. So they took Jesus and led him away.'],
    ],
    [
      [
        'John 19:17',
        'He went out, bearing his cross, to the place called “The Place of a Skull”, which is called in Hebrew, “Golgotha”,',
      ],
      [
        'Matthew 16:24',
        'Then Jesus said to his disciples, “If anyone desires to come after me, let him deny himself, and take up his cross, and follow me.',
      ],
      [
        'Luke 23:26',
        'When they led him away, they grabbed one Simon of Cyrene, coming from the country, and laid on him the cross, to carry it after Jesus.',
      ],
      [
        'Luke 23:27',
        'A great multitude of the people followed him, including women who also mourned and lamented him.',
      ],
      [
        'Luke 23:28',
        'But Jesus, turning to them, said, “Daughters of Jerusalem, don’t weep for me, but weep for yourselves and for your children.',
      ],
      ['Matthew 11:28', '“Come to me, all you who labor and are heavily burdened, and I will give you rest.'],
      [
        'Matthew 11:29',
        'Take my yoke upon you, and learn from me, for I am gentle and humble in heart; and you will find rest for your souls.',
      ],
      ['Matthew 11:30', 'For my yoke is easy, and my burden is light.”'],
      [
        'Isaiah 53:4',
        'Surely he has borne our sickness, and carried our suffering; yet we considered him plagued, struck by God, and afflicted.',
      ],
      ['Luke 23:32', 'There were also others, two criminals, led with him to be put to death.'],
    ],
    [
      [
        'Luke 23:33',
        'When they came to the place that is called The Skull, they crucified him there with the criminals, one on the right and the other on the left.',
      ],
      [
        'Luke 23:34',
        'Jesus said, “Father, forgive them, for they don’t know what they are doing.” Dividing his garments among them, they cast lots.',
      ],
      ['Luke 23:42', 'He said to Jesus, “Lord, remember me when you come into your Kingdom.”'],
      ['Luke 23:43', 'Jesus said to him, “Assuredly I tell you, today you will be with me in Paradise.”'],
      [
        'John 19:25',
        'But there were standing by the cross of Jesus his mother, and his mother’s sister, Mary the wife of Clopas, and Mary Magdalene.',
      ],
      [
        'John 19:26',
        'Therefore when Jesus saw his mother, and the disciple whom he loved standing there, he said to his mother, “Woman, behold, your son!”',
      ],
      [
        'John 19:27',
        'Then he said to the disciple, “Behold, your mother!” From that hour, the disciple took her to his own home.',
      ],
      [
        'Matthew 27:46',
        'About the ninth hour Jesus cried with a loud voice, saying, “Eli, Eli, lima sabachthani?” That is, “My God, my God, why have you forsaken me?”',
      ],
      [
        'Luke 23:46',
        'Jesus, crying with a loud voice, said, “Father, into your hands I commit my spirit!” Having said this, he breathed his last.',
      ],
      [
        'John 19:30',
        'When Jesus therefore had received the vinegar, he said, “It is finished.” He bowed his head, and gave up his spirit.',
      ],
    ],
  ],
  'Glorious': [
    [
      ['Mark 16:2', 'Very early on the first day of the week, they came to the tomb when the sun had risen.'],
      [
        'Mark 16:3',
        'They were saying among themselves, “Who will roll away the stone from the door of the tomb for us?”',
      ],
      [
        'Matthew 28:2',
        'Behold, there was a great earthquake, for an angel of the Lord descended from the sky, and came and rolled away the stone from the door, and sat on it.',
      ],
      [
        'Matthew 28:5',
        'The angel answered the women, “Don’t be afraid, for I know that you seek Jesus, who has been crucified.',
      ],
      [
        'Matthew 28:6',
        'He is not here, for he has risen, just like he said. Come, see the place where the Lord was lying.',
      ],
      [
        'Matthew 28:7',
        'Go quickly and tell his disciples, ‘He has risen from the dead, and behold, he goes before you into Galilee; there you will see him.’ Behold, I have told you.”',
      ],
      ['John 20:16', 'Jesus said to her, “Mary.” She turned and said to him, “Rabboni!” which is to say, “Teacher!”'],
      [
        'John 20:19',
        'When therefore it was evening, on that day, the first day of the week, and when the doors were locked where the disciples were assembled, for fear of the Jews, Jesus came and stood in the middle, and said to them, “Peace be to you.”',
      ],
      ['John 20:28', 'Thomas answered him, “My Lord and my God!”'],
      [
        'John 20:29',
        'Jesus said to him, “Because you have seen me, you have believed. Blessed are those who have not seen, and have believed.”',
      ],
    ],
    [
      [
        'Acts 1:3',
        'To these he also showed himself alive after he suffered, by many proofs, appearing to them over a period of forty days, and speaking about God’s Kingdom.',
      ],
      [
        'Matthew 28:18',
        'Jesus came to them and spoke to them, saying, “All authority has been given to me in heaven and on earth.',
      ],
      [
        'Matthew 28:19',
        'Go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit,',
      ],
      ['Mark 16:16', 'He who believes and is baptized will be saved; but he who disbelieves will be condemned.'],
      [
        'Matthew 28:20',
        'teaching them to observe all things that I commanded you. Behold, I am with you always, even to the end of the age.” Amen.',
      ],
      [
        'Acts 1:8',
        'But you will receive power when the Holy Spirit has come upon you. You will be witnesses to me in Jerusalem, in all Judea and Samaria, and to the uttermost parts of the earth.”',
      ],
      [
        'Acts 1:9',
        'When he had said these things, as they were looking, he was taken up, and a cloud received him out of their sight.',
      ],
      [
        'Mark 16:19',
        'So then the Lord, after he had spoken to them, was received up into heaven, and sat down at the right hand of God.',
      ],
      [
        'Acts 1:11',
        'who also said, “You men of Galilee, why do you stand looking into the sky? This Jesus, who was received up from you into the sky, will come back in the same way as you saw him going into the sky.”',
      ],
      [
        'John 14:2',
        'In my Father’s house are many homes. If it weren’t so, I would have told you. I am going to prepare a place for you.',
      ],
    ],
    [
      [
        'Acts 1:14',
        'All these with one accord continued steadfastly in prayer and supplication, along with the women, and Mary the mother of Jesus, and with his brothers.',
      ],
      ['Acts 2:1', 'Now when the day of Pentecost had come, they were all with one accord in one place.'],
      [
        'Acts 2:2',
        'Suddenly there came from the sky a sound like the rushing of a mighty wind, and it filled all the house where they were sitting.',
      ],
      ['Acts 2:3', 'Tongues like fire appeared and were distributed to them, and one sat on each of them.'],
      [
        'Acts 2:4',
        'They were all filled with the Holy Spirit, and began to speak with other languages, as the Spirit gave them the ability to speak.',
      ],
      [
        'John 14:26',
        'But the Counselor, the Holy Spirit, whom the Father will send in my name, he will teach you all things, and will remind you of all that I said to you.',
      ],
      [
        'John 14:27',
        'Peace I leave with you. My peace I give to you; not as the world gives, give I to you. Don’t let your heart be troubled, neither let it be fearful.',
      ],
      [
        'Acts 2:38',
        'Peter said to them, “Repent, and be baptized, every one of you, in the name of Jesus Christ for the forgiveness of sins, and you will receive the gift of the Holy Spirit.',
      ],
      [
        'Acts 2:41',
        'Then those who gladly received his word were baptized. There were added that day about three thousand souls.',
      ],
      ['Galatians 5:22', 'But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith,'],
    ],
    [
      [
        'Genesis 3:15',
        'I will put hostility between you and the woman, and between your offspring and her offspring. He will bruise your head, and you will bruise his heel.”',
      ],
      [
        'Psalm 45:10',
        'Listen, daughter, consider, and turn your ear. Forget your own people, and also your father’s house.',
      ],
      ['Song of Songs 2:10', 'My beloved spoke, and said to me, “Rise up, my love, my beautiful one, and come away.'],
      ['Song of Songs 4:7', 'You are all beautiful, my love. There is no spot in you.'],
      [
        'Song of Songs 6:10',
        'Who is she who looks out as the morning, beautiful as the moon, clear as the sun, and awesome as an army with banners?',
      ],
      [
        'Judith 15:9',
        'When they came to her, they all blessed her with one accord, and said to her, “You are the exaltation of Jerusalem! You are the great glory of Israel! You are the great rejoicing of our race!',
      ],
      ['Psalm 132:8', 'Arise, Yahweh, into your resting place; you, and the ark of your strength.'],
      [
        'Revelation 11:19',
        'God’s temple that is in heaven was opened, and the ark of the Lord’s covenant was seen in his temple. Lightnings, sounds, thunders, an earthquake, and great hail followed.',
      ],
      [
        '1 Corinthians 15:22-23',
        'For as in Adam all die, so also in Christ all will be made alive. But each in his own order: Christ the first fruits, then those who are Christ’s, at his coming.',
      ],
      [
        '1 Corinthians 15:54',
        'But when this perishable body will have become imperishable, and this mortal will have put on immortality, then what is written will happen: “Death is swallowed up in victory.”',
      ],
    ],
    [
      [
        'Revelation 12:1',
        'A great sign was seen in heaven: a woman clothed with the sun, and the moon under her feet, and on her head a crown of twelve stars.',
      ],
      [
        'Psalm 45:9',
        'Kings’ daughters are among your honorable women. At your right hand the queen stands in gold of Ophir.',
      ],
      [
        '1 Kings 2:19',
        'Bathsheba therefore went to king Solomon, to speak to him for Adonijah. The king rose up to meet her, and bowed himself to her, and sat down on his throne, and caused a throne to be set for the king’s mother; and she sat on his right hand.',
      ],
      ['Luke 1:52', 'He has put down princes from their thrones. And has exalted the lowly.'],
      ['Sirach 24:18', null],
      ['Proverbs 8:35', 'For whoever finds me, finds life, and will obtain favor from Yahweh.'],
      [
        'Revelation 2:10',
        'Don’t be afraid of the things which you are about to suffer. Behold, the devil is about to throw some of you into prison, that you may be tested; and you will have oppression for ten days. Be faithful to death, and I will give you the crown of life.',
      ],
      [
        '2 Timothy 4:8',
        'From now on, there is stored up for me the crown of righteousness, which the Lord, the righteous judge, will give to me on that day; and not to me only, but also to all those who have loved his appearing.',
      ],
      [
        'Romans 8:18',
        'For I consider that the sufferings of this present time are not worthy to be compared with the glory which will be revealed toward us.',
      ],
      [
        '1 Corinthians 2:9',
        'But as it is written, “Things which an eye didn’t see, and an ear didn’t hear, which didn’t enter into the heart of man, these God has prepared for those who love him.”',
      ],
    ],
  ],
  'Luminous': [
    [
      [
        'Matthew 3:1-2',
        'In those days, John the Baptizer came, preaching in the wilderness of Judea, saying, “Repent, for the Kingdom of Heaven is at hand!”',
      ],
      [
        'Matthew 3:3',
        'For this is he who was spoken of by Isaiah the prophet, saying, “The voice of one crying in the wilderness, make ready the way of the Lord. Make his paths straight.”',
      ],
      [
        'Matthew 3:11',
        'I indeed baptize you in water for repentance, but he who comes after me is mightier than I, whose shoes I am not worthy to carry. He will baptize you in the Holy Spirit.',
      ],
      ['Matthew 3:13', 'Then Jesus came from Galilee to the Jordan to John, to be baptized by him.'],
      ['Matthew 3:14', 'But John would have hindered him, saying, “I need to be baptized by you, and you come to me?”'],
      [
        'Matthew 3:15',
        'But Jesus, answering, said to him, “Allow it now, for this is the fitting way for us to fulfill all righteousness.” Then he allowed him.',
      ],
      [
        'Matthew 3:16',
        'Jesus, when he was baptized, went up directly from the water: and behold, the heavens were opened to him. He saw the Spirit of God descending as a dove, and coming on him.',
      ],
      [
        'Matthew 3:17',
        'Behold, a voice out of the heavens said, “This is my beloved Son, with whom I am well pleased.”',
      ],
      [
        'John 1:29',
        'The next day, he saw Jesus coming to him, and said, “Behold, the Lamb of God, who takes away the sin of the world!',
      ],
      [
        'John 3:5',
        'Jesus answered, “Most certainly I tell you, unless one is born of water and spirit, he can’t enter into God’s Kingdom.',
      ],
    ],
    [
      ['John 2:1', 'The third day, there was a marriage in Cana of Galilee. Jesus’ mother was there.'],
      ['John 2:2', 'Jesus also was invited, with his disciples, to the marriage.'],
      ['John 2:3', 'When the wine ran out, Jesus’ mother said to him, “They have no wine.”'],
      ['John 2:4', 'Jesus said to her, “Woman, what does that have to do with you and me? My hour has not yet come.”'],
      ['John 2:5', 'His mother said to the servants, “Whatever he says to you, do it.”'],
      [
        'John 2:6',
        'Now there were six water pots of stone set there after the Jews’ way of purifying, containing two or three metretes apiece.',
      ],
      ['John 2:7', 'Jesus said to them, “Fill the water pots with water.” They filled them up to the brim.'],
      ['John 2:8', 'He said to them, “Now draw some out, and take it to the ruler of the feast.” So they took it.'],
      [
        'John 2:10',
        'and said to him, “Everyone serves the good wine first, and when the guests have drunk freely, then that which is worse. You have kept the good wine until now!”',
      ],
      [
        'John 2:11',
        'This beginning of his signs Jesus did in Cana of Galilee, and revealed his glory; and his disciples believed in him.',
      ],
    ],
    [
      [
        'Mark 1:15',
        'and saying, “The time is fulfilled, and God’s Kingdom is at hand! Repent, and believe in the Good News.”',
      ],
      ['Matthew 5:3', '“Blessed are the poor in spirit, for theirs is the Kingdom of Heaven.'],
      ['Matthew 5:5', 'Blessed are the gentle, for they shall inherit the earth.'],
      ['Matthew 5:7', 'Blessed are the merciful, for they shall obtain mercy.'],
      ['Matthew 5:8', 'Blessed are the pure in heart, for they shall see God.'],
      ['Matthew 5:9', 'Blessed are the peacemakers, for they shall be called children of God.'],
      [
        'Matthew 6:33',
        'But seek first God’s Kingdom, and his righteousness; and all these things will be given to you as well.',
      ],
      ['Mark 2:5', 'Jesus, seeing their faith, said to the paralytic, “Son, your sins are forgiven you.”'],
      [
        'Luke 15:7',
        'I tell you that even so there will be more joy in heaven over one sinner who repents, than over ninety-nine righteous people who need no repentance.',
      ],
      [
        'John 20:23',
        'If you forgive anyone’s sins, they have been forgiven them. If you retain anyone’s sins, they have been retained.”',
      ],
    ],
    [
      [
        'Matthew 17:1',
        'After six days, Jesus took with him Peter, James, and John his brother, and brought them up into a high mountain by themselves.',
      ],
      [
        'Luke 9:29',
        'As he was praying, the appearance of his face was altered, and his clothing became white and dazzling.',
      ],
      [
        'Matthew 17:2',
        'He was transfigured before them. His face shone like the sun, and his garments became as white as the light.',
      ],
      ['Matthew 17:3', 'Behold, Moses and Elijah appeared to them talking with him.'],
      [
        'Matthew 17:4',
        'Peter answered, and said to Jesus, “Lord, it is good for us to be here. If you want, let’s make three tents here: one for you, one for Moses, and one for Elijah.”',
      ],
      [
        'Matthew 17:5',
        'While he was still speaking, behold, a bright cloud overshadowed them. Behold, a voice came out of the cloud, saying, “This is my beloved Son, in whom I am well pleased. Listen to him.”',
      ],
      ['Matthew 17:6', 'When the disciples heard it, they fell on their faces, and were very afraid.'],
      ['Matthew 17:7', 'Jesus came and touched them and said, “Get up, and don’t be afraid.”'],
      ['Matthew 17:8', 'Lifting up their eyes, they saw no one, except Jesus alone.'],
      [
        '2 Corinthians 5:17',
        'Therefore if anyone is in Christ, he is a new creation. The old things have passed away. Behold, all things have become new.',
      ],
    ],
    [
      [
        'John 13:1',
        'Now before the feast of the Passover, Jesus, knowing that his time had come that he would depart from this world to the Father, having loved his own who were in the world, he loved them to the end.',
      ],
      ['Luke 22:15', 'He said to them, “I have earnestly desired to eat this Passover with you before I suffer,'],
      [
        'Matthew 26:26',
        'As they were eating, Jesus took bread, gave thanks for it, and broke it. He gave to the disciples, and said, “Take, eat; this is my body.”',
      ],
      [
        'Matthew 26:27-28',
        'He took the cup, gave thanks, and gave to them, saying, “All of you drink it, for this is my blood of the new covenant, which is poured out for many for the remission of sins.',
      ],
      [
        'Luke 22:19',
        'He took bread, and when he had given thanks, he broke, and gave it to them, saying, “This is my body which is given for you. Do this in memory of me.”',
      ],
      [
        'John 6:35',
        'Jesus said to them, “I am the bread of life. He who comes to me will not be hungry, and he who believes in me will never be thirsty.',
      ],
      [
        'John 6:52',
        'The Jews therefore contended with one another, saying, “How can this man give us his flesh to eat?”',
      ],
      [
        'John 6:57',
        'As the living Father sent me, and I live because of the Father; so he who feeds on me, he will also live because of me.',
      ],
      [
        '1 Corinthians 11:26',
        'For as often as you eat this bread and drink this cup, you proclaim the Lord’s death until he comes.',
      ],
      [
        'Luke 24:30-31',
        'When he had sat down at the table with them, he took the bread and gave thanks. Breaking it, he gave it to them. Their eyes were opened, and they recognized him, and he vanished out of their sight.',
      ],
    ],
  ],
};
const MYSTERIES_LA = {
  'Joyful': [
    ['Annuntiatio', 'Pro amore humilitatis'],
    ['Visitatio', 'Pro caritate erga proximum'],
    ['Nativitas Domini', 'Pro amore Dei'],
    ['Praesentatio in Templo', 'Pro spiritu sacrificii'],
    ['Inventio in Templo', 'Pro zelo gloriae Dei'],
  ],
  'Sorrowful': [
    ['Agonia in Horto', 'Pro vera paenitentia peccatorum meorum'],
    ['Flagellatio ad Columnam', 'Pro spiritu mortificationis'],
    ['Coronatio Spinis', 'Pro fortitudine morali'],
    ['Baiulatio Crucis', 'Pro virtute patientiae'],
    ['Crucifixio et Mors', 'Pro gratia finalis perseverantiae'],
  ],
  'Glorious': [
    ['Resurrectio', 'Pro fide firma'],
    ['Ascensio', 'Pro virtute spei'],
    ['Descensus Spiritus Sancti', 'Pro zelo gloriae Dei'],
    ['Assumptio B.M.V.', 'Pro gratia bonae mortis'],
    ['Coronatio B.M.V.', 'Pro maiore amore erga Mariam'],
  ],
  'Luminous': [
    ['Baptisma in Iordane', 'Ut promissiones baptismales vivam'],
    ['Nuptiae in Cana', 'Ut faciam quodcumque Iesus dicit'],
    ['Annuntiatio Regni', 'Ut veniam Dei quaeram'],
    ['Transfiguratio', 'Ut novus homo in Christo fiam'],
    ['Institutio Eucharistiae', 'Pro actuosa participatione in Missa'],
  ],
};
const MYSTERY_VERSES_LA = {
  'Joyful': [
    [
      'Missus est angelus Gabriel a Deo in civitatem Galilaeae, cui nomen Nazareth, ad virginem desponsatam viro, cui nomen erat Ioseph… et nomen virginis Maria.',
      'Ave gratia plena: Dominus tecum: benedicta tu in mulieribus.',
      'Quae cum audisset, turbata est in sermone eius, et cogitabat qualis esset ista salutatio.',
      'Ne timeas, Maria, invenisti enim gratiam apud Deum.',
      'Ecce concipies in utero, et paries filium, et vocabis nomen eius Iesum.',
      'Hic erit magnus, et Filius Altissimi vocabitur.',
      'Quomodo fiet istud, quoniam virum non cognosco?',
      'Spiritus Sanctus superveniet in te, et virtus Altissimi obumbrabit tibi.',
      'Quia non erit impossibile apud Deum omne verbum.',
      'Ecce ancilla Domini, fiat mihi secundum verbum tuum.',
    ],
    [
      'Exsurgens autem Maria in diebus illis abiit in montana cum festinatione, in civitatem Iuda.',
      'Et intravit in domum Zachariae, et salutavit Elisabeth.',
      'Ut audivit salutationem Mariae Elisabeth, exsultavit infans in utero eius: et repleta est Spiritu Sancto Elisabeth.',
      'Benedicta tu inter mulieres, et benedictus fructus ventris tui.',
      'Et unde hoc mihi, ut veniat mater Domini mei ad me?',
      'Beata, quae credidisti, quoniam perficientur ea, quae dicta sunt tibi a Domino.',
      'Magnificat anima mea Dominum: et exsultavit spiritus meus in Deo salutari meo.',
      'Quia respexit humilitatem ancillae suae: ecce enim ex hoc beatam me dicent omnes generationes.',
      'Quia fecit mihi magna qui potens est: et sanctum nomen eius.',
      'Mansit autem Maria cum illa quasi mensibus tribus: et reversa est in domum suam.',
    ],
    [
      'Exiit edictum a Caesare Augusto ut describeretur universus orbis.',
      'Ascendit autem et Ioseph a Galilaea… in civitatem David, quae vocatur Bethlehem… ut profiteretur cum Maria desponsata sibi uxore praegnante.',
      'Et peperit filium suum primogenitum, et pannis eum involvit, et reclinavit eum in praesepio: quia non erat eis locus in diversorio.',
      'Et pastores erant in regione eadem vigilantes, et custodientes vigilias noctis super gregem suum.',
      'Nolite timere: ecce enim evangelizo vobis gaudium magnum, quod erit omni populo.',
      'Quia natus est vobis hodie Salvator, qui est Christus Dominus, in civitate David.',
      'Gloria in altissimis Deo, et in terra pax hominibus bonae voluntatis.',
      'Et venerunt festinantes: et invenerunt Mariam, et Ioseph, et infantem positum in praesepio.',
      'Et intrantes domum, invenerunt puerum cum Maria matre eius, et procidentes adoraverunt eum.',
      'Maria autem conservabat omnia verba haec, conferens in corde suo.',
    ],
    [
      'Tulerunt illum in Ierusalem, ut sisterent eum Domino.',
      'Omne masculinum adaperiens vulvam, sanctum Domino vocabitur.',
      'Et ut darent hostiam… par turturum, aut duos pullos columbarum.',
      'Et ecce homo erat in Ierusalem, cui nomen Simeon, et homo iste iustus et timoratus, exspectans consolationem Israel.',
      'Et responsum acceperat a Spiritu Sancto, non visurum se mortem, nisi prius videret Christum Domini.',
      'Et ipse accepit eum in ulnas suas: et benedixit Deum.',
      'Nunc dimittis servum tuum, Domine, secundum verbum tuum in pace: quia viderunt oculi mei salutare tuum.',
      'Lumen ad revelationem gentium, et gloriam plebis tuae Israel.',
      'Ecce positus est hic in ruinam, et in resurrectionem multorum in Israel: et in signum, cui contradicetur.',
      'Et tuam ipsius animam pertransibit gladius, ut revelentur ex multis cordibus cogitationes.',
    ],
    [
      'Et ibant parentes eius per omnes annos in Ierusalem, in die solemni Paschae.',
      'Et cum factus esset annorum duodecim, ascendentibus illis Ierosolymam secundum consuetudinem diei festi, consummatisque diebus, cum redirent…',
      'Remansit puer Iesus in Ierusalem, et non cognoverunt parentes eius.',
      'Existimantes autem illum esse in comitatu, venerunt iter diei, et requirebant eum inter cognatos et notos.',
      'Et non invenientes, regressi sunt in Ierusalem, requirentes eum.',
      'Post triduum invenerunt illum in templo sedentem in medio doctorum, audientem illos, et interrogantem eos.',
      'Stupebant autem omnes, qui eum audiebant, super prudentia et responsis eius.',
      'Fili, quid fecisti nobis sic? ecce pater tuus et ego dolentes quaerebamus te.',
      'Nesciebatis quia in his, quae Patris mei sunt, oportet me esse?',
      'Et descendit cum eis, et venit Nazareth: et erat subditus illis… Et Iesus proficiebat sapientia, et aetate, et gratia apud Deum et homines.',
    ],
  ],
  'Sorrowful': [
    [
      'Venit Iesus cum illis in villam, quae dicitur Gethsemani… Sedete hic donec vadam illuc, et orem.',
      'Coepit contristari et maestus esse.',
      'Tristis est anima mea usque ad mortem: sustinete hic, et vigilate mecum.',
      'Pater mi, si possibile est, transeat a me calix iste: verumtamen non sicut ego volo, sed sicut tu.',
      'Apparuit autem illi angelus de caelo, confortans eum.',
      'Et factus in agonia, prolixius orabat. Et factus est sudor eius sicut guttae sanguinis decurrentis in terram.',
      'Sic non potuistis una hora vigilare mecum?',
      'Vigilate, et orate ut non intretis in tentationem. Spiritus quidem promptus est, caro autem infirma.',
      'Pater mi, si non potest hic calix transire nisi bibam illum, fiat voluntas tua.',
      'Iuda, osculo Filium hominis tradis?',
    ],
    [
      'Mane autem facto, consilium inierunt omnes principes sacerdotum et seniores populi adversus Iesum, ut eum morti traderent.',
      'Vincientes Iesum, duxerunt, et tradiderunt Pilato.',
      'Tu es rex Iudaeorum?',
      'Regnum meum non est de hoc mundo.',
      'Ego in hoc natus sum, et ad hoc veni in mundum, ut testimonium perhibeam veritati.',
      'Dicit ei Pilatus: Quid est veritas?… Ego nullam invenio in eo causam.',
      'Quid igitur faciam de Iesu, qui dicitur Christus? Dicunt omnes: Crucifigatur.',
      'Tunc ergo apprehendit Pilatus Iesum, et flagellavit.',
      'Ipse autem vulneratus est propter iniquitates nostras, attritus est propter scelera nostra… et livore eius sanati sumus.',
      'Oblatus est quia ipse voluit, et non aperuit os suum: sicut ovis ad occisionem ducetur.',
    ],
    [
      'Tunc milites praesidis suscipientes Iesum in praetorium, congregaverunt ad eum universam cohortem.',
      'Et exuentes eum, chlamydem coccineam circumdederunt ei.',
      'Et plectentes coronam de spinis, posuerunt super caput eius, et arundinem in dextera eius.',
      'Et genu flexo ante eum, illudebant ei, dicentes: Ave rex Iudaeorum.',
      'Et exspuentes in eum, acceperunt arundinem, et percutiebant caput eius.',
      'Exivit ergo Iesus portans coronam spineam, et purpureum vestimentum. Et dicit eis: Ecce homo.',
      'Cum ergo vidissent eum pontifices… clamabant, dicentes: Crucifige, crucifige eum.',
      'Non habemus regem, nisi Caesarem.',
      'Despectum, et novissimum virorum, virum dolorum, et scientem infirmitatem.',
      'Tunc ergo tradidit eis illum ut crucifigeretur.',
    ],
    [
      'Et baiulans sibi crucem exivit in eum, qui dicitur Calvariae, locum.',
      'Si quis vult post me venire, abneget semetipsum, et tollat crucem suam, et sequatur me.',
      'Apprehenderunt Simonem quemdam Cyrenensem… et imposuerunt illi crucem portare post Iesum.',
      'Sequebatur autem illum multa turba populi, et mulierum, quae plangebant et lamentabantur eum.',
      'Filiae Ierusalem, nolite flere super me, sed super vos ipsas flete, et super filios vestros.',
      'Venite ad me omnes, qui laboratis, et onerati estis, et ego reficiam vos.',
      'Tollite iugum meum super vos, et discite a me, quia mitis sum, et humilis corde.',
      'Iugum enim meum suave est, et onus meum leve.',
      'Vere languores nostros ipse tulit, et dolores nostros ipse portavit.',
      'Ducebantur autem et alii duo nequam cum eo, ut interficerentur.',
    ],
    [
      'Postquam venerunt in locum, qui vocatur Calvariae, ibi crucifixerunt eum.',
      'Pater, dimitte illis: non enim sciunt quid faciunt.',
      'Domine, memento mei cum veneris in regnum tuum.',
      'Amen dico tibi: hodie mecum eris in paradiso.',
      'Stabant autem iuxta crucem Iesu mater eius.',
      'Mulier, ecce filius tuus.',
      'Deinde dicit discipulo: Ecce mater tua.',
      'Deus meus, Deus meus, ut quid dereliquisti me?',
      'Pater, in manus tuas commendo spiritum meum.',
      'Consummatum est. Et inclinato capite tradidit spiritum.',
    ],
  ],
  'Glorious': [
    [
      'Valde mane una sabbatorum, veniunt ad monumentum, orto iam sole.',
      'Quis revolvet nobis lapidem ab ostio monumenti?',
      'Angelus enim Domini descendit de caelo: et accedens revolvit lapidem, et sedebat super eum.',
      'Nolite timere vos: scio enim, quod Iesum, qui crucifixus est, quaeritis.',
      'Non est hic: surrexit enim, sicut dixit.',
      'Cito euntes, dicite discipulis eius quia surrexit.',
      'Dicit ei Iesus: Maria. Conversa illa, dicit ei: Rabboni.',
      'Venit Iesus, et stetit in medio, et dixit eis: Pax vobis.',
      'Dominus meus, et Deus meus.',
      'Beati qui non viderunt, et crediderunt.',
    ],
    [
      'Praebuit seipsum vivum post passionem suam in multis argumentis, per dies quadraginta apparens eis, et loquens de regno Dei.',
      'Data est mihi omnis potestas in caelo et in terra.',
      'Euntes ergo docete omnes gentes: baptizantes eos in nomine Patris, et Filii, et Spiritus Sancti.',
      'Qui crediderit, et baptizatus fuerit, salvus erit.',
      'Ecce ego vobiscum sum omnibus diebus, usque ad consummationem saeculi.',
      'Accipietis virtutem supervenientis Spiritus Sancti in vos, et eritis mihi testes.',
      'Videntibus illis, elevatus est: et nubes suscepit eum ab oculis eorum.',
      'Assumptus est in caelum, et sedet a dextris Dei.',
      'Hic Iesus, qui assumptus est a vobis in caelum, sic veniet quemadmodum vidistis eum euntem in caelum.',
      'In domo Patris mei mansiones multae sunt… vado parare vobis locum.',
    ],
    [
      'Hi omnes erant perseverantes unanimiter in oratione cum mulieribus, et Maria matre Iesu.',
      'Cum complerentur dies Pentecostes, erant omnes pariter in eodem loco.',
      'Factus est repente de caelo sonus, tamquam advenientis spiritus vehementis.',
      'Apparuerunt illis dispertitae linguae tamquam ignis, seditque supra singulos eorum.',
      'Repleti sunt omnes Spiritu Sancto, et coeperunt loqui variis linguis.',
      'Paraclitus autem Spiritus Sanctus, quem mittet Pater in nomine meo, ille vos docebit omnia.',
      'Pacem relinquo vobis, pacem meam do vobis.',
      'Poenitentiam agite, et baptizetur unusquisque vestrum in nomine Iesu Christi in remissionem peccatorum vestrorum: et accipietis donum Spiritus Sancti.',
      'Appositae sunt in die illa animae circiter tria millia.',
      'Fructus autem Spiritus est: caritas, gaudium, pax, patientia, benignitas, bonitas, longanimitas.',
    ],
    [
      'Inimicitias ponam inter te et mulierem… ipsa conteret caput tuum.',
      'Audi, filia, et vide, et inclina aurem tuam.',
      'Surge, propera, amica mea, columba mea, formosa mea, et veni.',
      'Tota pulchra es, amica mea, et macula non est in te.',
      'Quae est ista, quae progreditur quasi aurora consurgens, pulchra ut luna, electa ut sol?',
      'Tu gloria Ierusalem, tu laetitia Israel, tu honorificentia populi nostri.',
      'Surge, Domine, in requiem tuam, tu et arca sanctificationis tuae.',
      'Et apertum est templum Dei in caelo: et visa est arca testamenti eius in templo eius.',
      'Sicut in Adam omnes moriuntur, ita et in Christo omnes vivificabuntur. Unusquisque autem in suo ordine.',
      'Absorpta est mors in victoria.',
    ],
    [
      'Signum magnum apparuit in caelo: mulier amicta sole, et luna sub pedibus eius, et in capite eius corona stellarum duodecim.',
      'Astitit regina a dextris tuis in vestitu deaurato, circumdata varietate.',
      'Positus est thronus matri regis, quae sedit ad dexteram eius.',
      'Deposuit potentes de sede, et exaltavit humiles.',
      'Ego mater pulchrae dilectionis, et timoris, et agnitionis, et sanctae spei.',
      'Qui me invenerit, inveniet vitam, et hauriet salutem a Domino.',
      'Esto fidelis usque ad mortem, et dabo tibi coronam vitae.',
      'In reliquo reposita est mihi corona iustitiae, quam reddet mihi Dominus in illa die, iustus iudex.',
      'Non sunt condignae passiones huius temporis ad futuram gloriam, quae revelabitur in nobis.',
      'Quod oculus non vidit, nec auris audivit, nec in cor hominis ascendit, quae praeparavit Deus iis qui diligunt illum.',
    ],
  ],
  'Luminous': [
    [
      'Venit Ioannes Baptista praedicans in deserto Iudaeae, et dicens: Poenitentiam agite: appropinquavit enim regnum caelorum.',
      'Parate viam Domini: rectas facite semitas eius.',
      'Ego quidem baptizo vos in aqua in poenitentiam: qui autem post me venturus est, fortior me est.',
      'Tunc venit Iesus a Galilaea in Iordanem ad Ioannem, ut baptizaretur ab eo.',
      'Ego a te debeo baptizari, et tu venis ad me?',
      'Sine modo: sic enim decet nos implere omnem iustitiam.',
      'Aperti sunt ei caeli: et vidit Spiritum Dei descendentem sicut columbam, et venientem super se.',
      'Hic est Filius meus dilectus, in quo mihi complacui.',
      'Ecce agnus Dei, ecce qui tollit peccatum mundi.',
      'Nisi quis renatus fuerit ex aqua et Spiritu Sancto, non potest introire in regnum Dei.',
    ],
    [
      'Nuptiae factae sunt in Cana Galilaeae: et erat mater Iesu ibi.',
      'Vocatus est autem et Iesus, et discipuli eius ad nuptias.',
      'Et deficiente vino, dicit mater Iesu ad eum: Vinum non habent.',
      'Quid mihi et tibi est, mulier? nondum venit hora mea.',
      'Quodcumque dixerit vobis, facite.',
      'Erant autem ibi lapideae hydriae sex positae.',
      'Implete hydrias aqua. Et impleverunt eas usque ad summum.',
      'Haurite nunc, et ferte architriclino.',
      'Tu autem servasti bonum vinum usque adhuc.',
      'Hoc fecit initium signorum Iesus in Cana Galilaeae: et manifestavit gloriam suam, et crediderunt in eum discipuli eius.',
    ],
    [
      'Impletum est tempus, et appropinquavit regnum Dei: poenitemini, et credite Evangelio.',
      'Beati pauperes spiritu: quoniam ipsorum est regnum caelorum.',
      'Beati qui lugent: quoniam ipsi consolabuntur.',
      'Beati misericordes: quoniam ipsi misericordiam consequentur.',
      'Beati mundo corde: quoniam ipsi Deum videbunt.',
      'Beati pacifici: quoniam filii Dei vocabuntur.',
      'Quaerite ergo primum regnum Dei, et iustitiam eius: et haec omnia adiicientur vobis.',
      'Fili, dimittuntur tibi peccata tua.',
      'Gaudium erit in caelo super uno peccatore poenitentiam agente.',
      'Quorum remiseritis peccata, remittuntur eis.',
    ],
    [
      'Assumit Iesus Petrum, et Iacobum, et Ioannem fratrem eius, et ducit illos in montem excelsum seorsum.',
      'Dum oraret, facta est species vultus eius altera.',
      'Resplenduit facies eius sicut sol: vestimenta autem eius facta sunt alba sicut nix.',
      'Et ecce apparuerunt illis Moyses et Elias cum eo loquentes.',
      'Domine, bonum est nos hic esse.',
      'Nubes lucida obumbravit eos. Et ecce vox de nube, dicens: Hic est Filius meus dilectus, in quo mihi bene complacui: ipsum audite.',
      'Audientes discipuli ceciderunt in faciem suam, et timuerunt valde.',
      'Surgite, et nolite timere.',
      'Levantes autem oculos suos, neminem viderunt, nisi solum Iesum.',
      'Si qua ergo in Christo nova creatura, vetera transierunt, ecce facta sunt omnia nova.',
    ],
    [
      'Cum dilexisset suos, qui erant in mundo, in finem dilexit eos.',
      'Desiderio desideravi hoc Pascha manducare vobiscum, antequam patiar.',
      'Accepit Iesus panem, et benedixit, ac fregit, deditque discipulis suis, et ait: Accipite, et comedite: hoc est corpus meum.',
      'Et accipiens calicem gratias egit… dicens: Bibite ex hoc omnes. Hic est enim sanguis meus novi testamenti.',
      'Hoc facite in meam commemorationem.',
      'Ego sum panis vitae: qui venit ad me, non esuriet.',
      'Ego sum panis vivus, qui de caelo descendi. Si quis manducaverit ex hoc pane, vivet in aeternum.',
      'Qui manducat meam carnem, et bibit meum sanguinem, in me manet, et ego in illo.',
      'Quotiescumque enim manducabitis panem hunc, et calicem bibetis, mortem Domini annuntiabitis donec veniat.',
      'Accepit panem, et benedixit, ac fregit, et porrigebat illis. Et aperti sunt oculi eorum, et cognoverunt eum.',
    ],
  ],
};
