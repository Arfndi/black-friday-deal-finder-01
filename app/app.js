// DealSignal — Black Friday Finder
// Offline snapshot: every price below was read at the named store or in a
// dated deals source naming the store on 27 Nov 2026. No network requests
// are made at runtime; store links are plain anchors.

var CHECKED = '27 Nov 2026';

var SIGNALS = {
  'new-low': { label: 'New low', bonus: 15 },
  'strong': { label: 'Strong price', bonus: 8 },
  'routine': { label: 'Routine sale', bonus: 0 },
  'caution': { label: 'Anchor caution', bonus: -10 }
};

var DEALS = [
  { name: 'Samsung 65" Class U8000H Crystal UHD 4K TV (2026)', cat: 'TVs', store: 'Best Buy', url: 'https://www.bestbuy.com/product/samsung-65-class-u8000h-series-crystal-uhd-4k-smart-tizen-tv-2026/JJGRF3QTGR/sku/6670835', sale: 299.99, usual: 399.99, signal: 'strong', evidence: 'Best Buy lists it as a Black Friday deal, $100 under its $399.99 comparable value.', source: 'Best Buy product page' },
  { name: 'Nintendo Switch 2 + Mario Kart World Bundle', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/6689812', sale: 499.99, usual: 549.99, signal: 'strong', evidence: 'Nintendo\u2019s only console cut this season: $50 off Nov 22\u2013Dec 5, matched at Best Buy, Walmart and Target.', source: 'Best Buy product page' },
  { name: 'Amazon Kindle Paperwhite (16 GB, 2024)', cat: 'E-readers', store: 'Best Buy', url: 'https://www.bestbuy.com/product/amazon-kindle-paperwhite-16-gb-2024-black/J39HW6QL86/sku/6602737?utm_source=meta&utm_medium=feed&fs=tovcsc&country=US', sale: 129.99, usual: 199.99, signal: 'strong', evidence: 'Within $5 of the lowest price ever tracked for this model (Android Police, Nov 20).', source: 'Best Buy product page' },
  { name: 'HP OmniBook 5 14" 2K OLED Touchscreen Laptop', cat: 'Laptops & Tablets', store: 'Best Buy', url: 'https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-storage-starlit-blue/J3KSW748W6/sku/6690110', sale: 449.99, usual: 799.99, signal: 'strong', evidence: 'A 2K OLED touchscreen laptop under $450, against a $799.99 comparable value.', source: 'Best Buy product page' },
  { name: 'Apple AirPods Pro 3', cat: 'Audio', store: 'Walmart', url: 'https://www.walmart.com/ip/AirPods-Pro-3/17835006350', sale: 149.00, usual: 249.00, signal: 'new-low', evidence: 'Walmart price read Nov 27; PhoneArena calls $149 a new record low for AirPods Pro 3.', source: 'Walmart product page' },
  { name: 'Sony DualSense Wireless Controller — Starlight Blue', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/sony-interactive-entertainment-dualsense-wireless-controller-for-ps5-pc-mac-mobile-starlight-blue/JXHQ37T6K8', sale: 54.99, usual: 74.99, signal: 'strong', evidence: '$20 off the $74.99 DualSense price, in line with Sony\u2019s own $20-off promotion.', source: 'Best Buy product page' },
  { name: 'Samsung 55" Class M70H Mini LED 4K TV (2026)', cat: 'TVs', store: 'Best Buy', url: 'https://www.bestbuy.com/product/samsung-55-class-m70h-series-mini-led-4k-uhd-samsungvision-ai-smart-tizen-tv-2026/JJGRF3QGP2', sale: 299.99, usual: 449.99, signal: 'strong', evidence: 'Strong price, not a record: price history shows $297.99 on Oct 28 and $299.99 recurring since September.', source: 'Best Buy product page' },
  { name: 'LG 75" Class NU700B 4K UHD Smart TV (2026)', cat: 'TVs', store: 'Best Buy', url: 'https://www.bestbuy.com/product/lg-75-class-nu700b-series-led-nano-ai-4k-uhd-smart-webos-tv-2026/JJ8VPZKFYQ/sku/6675539?ref=166_625&loc=SOC_MDF_ASC_1692337_120241030455150259_FY27_None_TVV_LG_10006269_OG_PDSOC_MULTI_META_CVR_Socialplus_MDF_NA_April2026_Facebook_Instream_Video&utm_medium=paid&utm_source=fb&utm_id=120241030455150259&utm_content=120241041866070259&utm_term=120241041865980259&utm_campaign=120241030455150259&media_type=image', sale: 399.99, usual: 649.99, signal: 'strong', evidence: '$50 below the $449.99 price it front-paged at in October (Slickdeals).', source: 'Best Buy product page' },
  { name: 'Donkey Kong Bananza — Nintendo Switch 2', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/donkey-kong-bananza-nintendo-switch-2/J7GSL5JFFJ/sku/6414108?utm_source=meta&utm_medium=feed&fs=tox51s', sale: 49.99, usual: 69.99, signal: 'new-low', evidence: 'Called the lowest price yet for the Switch 2 launch title; $20 off through Nov 29.', source: 'Best Buy product page' },
  { name: 'Elden Ring Nightreign — PlayStation 5', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/elden-ring-nightreign-playstation-5/JXWPJZKY7R?irgwc=1&afsrc=1&irclickid=&ref=388&loc=The%20Shortcut%20LLC%20%28Matt%20Swider%29&mpid=3094630&acampid=', sale: 19.99, usual: 29.99, signal: 'strong', evidence: 'Best Buy shows Save $10 on the PS5 edition, bringing it under $20.', source: 'Best Buy product page' },
  { name: 'Hisense 98" Class QD5 Hi-QLED 4K Fire TV (2026)', cat: 'TVs', store: 'Best Buy', url: 'https://www.bestbuy.com/product/hisense-98-class-qd5-hi-qled-series-4k-uhd-smart-fire-tv-2026/J3Z9Z42FS4/sku/6685580', sale: 799.99, usual: 2499.99, signal: 'caution', evidence: 'A 98-inch screen under $800 is the real story; the $2,499.99 comparable value is a very high anchor, so judge the $799.99 final price, not the 68% headline.', source: 'Best Buy product page' },
  { name: 'TCL 65" S4CF 4K UHD HDR Smart TV with Fire TV (2026)', cat: 'TVs', store: 'Best Buy', url: 'https://www.bestbuy.com/site/-/6687112.p?skuId=6687112', sale: 229.99, usual: 469.99, signal: 'new-low', evidence: 'DealNews calls it the best price seen for this model, $40 under a recent mention.', source: 'Best Buy product page' },
  { name: 'Apple 11-inch iPad A16 Wi-Fi 128GB', cat: 'Laptops & Tablets', store: 'Best Buy', url: 'https://www.bestbuy.com/product/apple-11-inch-ipad-a16-chip-with-wi-fi-128gb-blue/JJGCQG36LS/sku/6578268?utm_source=meta&utm_medium=feed&fs=toxz6h', sale: 399.00, usual: 449.00, signal: 'routine', evidence: 'A small $50 Apple discount; this level of cut returns regularly, so there is no rush.', source: 'Best Buy product page' },
  { name: 'Lenovo Chromebook IdeaPad Slim 3 14" 2K Touchscreen', cat: 'Laptops & Tablets', store: 'Best Buy', url: 'https://www.bestbuy.com/site/lenovo-chromebook-ideapad-slim-3-14-2k-touchscreen-laptop-mediatek-kompanio-500-series-2026-4gb-memory-64-gb-storage-cosmic-blue/6673811.p?skuId=6673811', sale: 189.00, usual: 419.00, signal: 'caution', evidence: 'The sub-$200 final price is the story; a deals roundup questioned whether the $419 anchor is accurate.', source: 'Best Buy product page' },
  { name: 'Apple MacBook Air 13" M5 16GB / 512GB', cat: 'Laptops & Tablets', store: 'Best Buy', url: 'https://www.bestbuy.com/product/apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-starlight/JJGCQLKCJZ/sku/6559890', sale: 1049.00, usual: 1299.00, signal: 'strong', evidence: '$250 off at Best Buy; the same $1,049 price runs at Amazon.', source: 'Best Buy product page' },
  { name: 'Apple 11-inch iPad Air M4 Wi-Fi 128GB', cat: 'Laptops & Tablets', store: 'Best Buy', url: 'https://www.bestbuy.com/product/apple-11-inch-ipad-air-m4-chip-wi-fi-128gb-space-gray/JJGCQYCTW2/sku/6586895', sale: 649.00, usual: 749.00, signal: 'strong', evidence: '$100 under the $749 comparable value for the M4 iPad Air.', source: 'Best Buy product page' },
  { name: 'Insignia 40" F40 Series Full HD Smart Fire TV', cat: 'TVs', store: 'Best Buy', url: 'https://www.bestbuy.com/product/insignia-40-class-f40-series-led-full-hd-1080p-smart-fire-tv/J2FPJK67CQ/sku/6614066', sale: 84.98, usual: 149.99, signal: 'strong', evidence: 'The cheapest way into a 40-inch smart TV this weekend, $65.01 under comparable value.', source: 'Best Buy product page' },
  { name: 'Samsung 75" Class U7900H UHD 4K TV', cat: 'TVs', store: 'Best Buy', url: 'https://www.bestbuy.com/product/samsung-75-class-u7900-series-uhd-4k-smart-tizen-tv/JJGRF3V3L2/sku/6688397', sale: 399.99, usual: 599.99, signal: 'strong', evidence: 'A 75-inch 4K TV under $400, $200 under its comparable value.', source: 'Best Buy product page' },
  { name: 'Roborock Qrevo S Pro SE Robot Vacuum & Mop', cat: 'Home', store: 'Walmart', url: 'https://www.walmart.com/ip/Roborock-Qrevo-series-S-Pro-SE-Robot-Vacuum-Mop-18-000Pa-Suction-Multifunctional-Dock-167-Mop-Self-Cleaning-Smart-Obstacle-Avoidance-Anti-Tangle-Brus/20268022046', sale: 379.99, usual: 699.99, signal: 'new-low', evidence: '9to5toys calls $379.99 the lowest price of the year for the Qrevo S Pro, $320 under its $699.99 list.', source: 'Walmart product page' },
  { name: 'TCL 98" Q Series QLED 4K Google TV (98Q51BG)', cat: 'TVs', store: 'Walmart', url: 'https://www.walmart.com/ip/TCL-98-Q-Series-NEW-2025-4K-QLED-144Hz-Dolby-Vision-HDR-Dolby-Atmos-Google-TV-including-Built-in-Google-Assistant-with-Voice-Remote-98Q51BG/20226268028?classType=REGULAR&athbdg=L1103', sale: 898.00, usual: 1499.99, signal: 'strong', evidence: 'A 98-inch QLED under $900 at Walmart, $601.99 under its was-price.', source: 'Walmart product page' },
  { name: 'Hisense 75" Class H5R1 4K Roku TV (2026)', cat: 'TVs', store: 'Walmart', url: 'https://goto.walmart.com/c/10621/1167790/9383?sharedid=techbargains.com&subId1=02xDr1m4GyIkhV9qEM8kgIF&u=https%3A%2F%2Fwww.walmart.com%2Fip%2FHisense-75-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-75H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise%2F20272208349', sale: 328.00, usual: 668.00, signal: 'strong', evidence: 'The cheapest 75-inch TV in Walmart\u2019s Black Friday lineup, $340 under its $668 regular price.', source: 'Walmart product page' },
  { name: 'LG 55" Class C6 OLED evo 4K TV (2026)', cat: 'TVs', store: 'Best Buy', url: 'https://www.bestbuy.com/product/lg-55-class-c6-series-oled-evo-ai-4k-smart-webos-tv-2026/JJ8VPZKKP3', sale: 999.99, usual: 1999.99, signal: 'strong', evidence: 'Half the $1,999.99 comparable value for a 2026 OLED evo (sold via Best Buy marketplace).', source: 'Best Buy product page' },
  { name: 'Samsung 65" Class S84H OLED 4K TV (2026)', cat: 'TVs', store: 'Best Buy', url: 'https://www.bestbuy.com/product/samsung-65-class-s84h-series-oled-4k-uhd-samsungvision-ai-smart-tizen-tv-2026/JJGRF87Q6W?acampID=', sale: 899.99, usual: 2099.99, signal: 'strong', evidence: 'Best Buy\u2019s product offer read at $899.99 against a $2,099.99 comparable value — a 65-inch OLED under $900.', source: 'Best Buy product page' },
  { name: 'Kirby Air Riders — Nintendo Switch 2 [Digital]', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/kirby-air-riders-nintendo-switch-2-digital/JCQ6HZCPR3', sale: 49.99, usual: 69.99, signal: 'strong', evidence: '$20 off the $69.99 comparable value in Nintendo\u2019s Nov 22\u201329 promotion.', source: 'Best Buy product page' },
  { name: 'Metroid Prime 4: Beyond — Nintendo Switch 2 [Digital]', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/metroid-prime-4-beyond-nintendo-switch-2-digital/JCQ6HZ2WLT', sale: 49.99, usual: 69.99, signal: 'strong', evidence: '$20 off at Best Buy, Amazon and Target during Nintendo\u2019s promotion.', source: 'Best Buy product page' },
  { name: 'Microsoft Xbox Wireless Controller — Deep Pink', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/microsoft-xbox-wireless-controller-for-xbox-series-x-xbox-series-s-xbox-one-pcs-and-cloud-enabled-devices-deep-pink/JJGXPXQ257/sku/6503118', sale: 49.99, usual: 69.99, signal: 'strong', evidence: 'Special-edition colors at $49.99; the same controller line lists at $69.99.', source: 'Best Buy product page' },
  { name: 'NBA 2K27 — PlayStation 5', cat: 'Gaming', store: 'Walmart', url: 'https://www.walmart.com/ip/NBA-2K27-PlayStation-5-Game/20658424522', sale: 29.97, usual: 69.99, signal: 'new-low', evidence: 'Deku Deals flags $29.97 as the lowest price ever for NBA 2K27.', source: 'Walmart product page' },
  { name: 'God of War Ragnar\u00f6k Standard Edition — PlayStation 5', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/god-of-war-ragnarok-standard-edition-playstation-5/JXHQ3C7VHL?irclickid=&irgwc=1&ref=198&loc=TodayShowNBC&acampID=0&mpid=2465030&affgroup=%22Content%22', sale: 29.99, usual: 69.99, signal: 'strong', evidence: '$40 under the $69.99 comparable value for the PS5 standard edition.', source: 'Best Buy product page' },
  { name: 'Ghost of Tsushima Director\u2019s Cut — PlayStation 5', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/ghost-of-tsushima-directors-cut-playstation-5/JXHQ3CJJ7W/sku/6470670?ref=166_625&loc=SOC_MDF_ASC_1692337_120246646267490259_FY27_None_GAM_SONY_10007373_OG_PDSOC_MULTI_META_CVR_Socialplus_MDF_NA_June2026_Facebook_Mobile_Feed&media_type=image', sale: 29.99, usual: 69.99, signal: 'strong', evidence: '$40 under comparable value, and the Director\u2019s Cut includes the Iki Island expansion.', source: 'Best Buy product page' },
  { name: 'Ninja Air Fryer 4-Qt (AF101)', cat: 'Home', store: 'Best Buy', url: 'https://www.bestbuy.com/product/ninja-air-fryer-black-gray/JXJVXGK9G5/sku/6269234?utm_source=meta&utm_medium=feed&fs=toy3dn', sale: 79.99, usual: 119.99, signal: 'strong', evidence: 'A 90-day low on Amazon\u2019s Nov 23 check; Best Buy matches $79.99 with restock listed Dec 1.', source: 'Best Buy product page' },
  { name: 'Ring Battery Doorbell 2K (2026)', cat: 'Smart Home', store: 'Best Buy', url: 'https://www.bestbuy.com/product/ring-battery-doorbell-2k-2026-retinal-2k-wide-angle-video-6x-enhanced-zoom-two-way-talk-and-built-in-battery-mocha/J39TLS962Z/sku/6672491?ref=198&irclickid=&irgwc=1&afsrc=1&loc=eDealinfo+USA+Inc.&acampID=&mpid=10577&affgroup=%22Deals%22', sale: 39.99, usual: 99.99, signal: 'strong', evidence: '60% off the $99.99 regular price, matching the earlier front-page deal.', source: 'Best Buy product page' },
  { name: 'Dyson V9 Motorbar Cordless Vacuum', cat: 'Home', store: 'Dyson', url: 'https://www.dyson.com/vacuum-cleaners/cordless/v9/motorbar?ef_id=Cj0KCQiA5NXXBhDEARIsABAJhdLa-sPtg38OfxvDCYVFFDGVupetjAHTvhvwnJzeE2lP7mlVaBxwfBkaAv_uEALw_wcB:G:s&externalId=b6x0z&gad_campaignid=19692505813', sale: 269.99, usual: 599.99, signal: 'strong', evidence: '55% off at Dyson\u2019s own store; the cheapest Dyson cordless this season.', source: 'Dyson product page' },
  { name: 'Apple AirPods Max 2 (USB-C)', cat: 'Audio', store: 'Best Buy', url: 'https://www.bestbuy.com/product/apple-airpods-max-2-usb-c-starlight/JJGCQYH9TL/sku/6550081', sale: 419.00, usual: 549.00, signal: 'strong', evidence: '$130 off the $549 regular price at Best Buy and Amazon.', source: 'Best Buy product page' },
  { name: 'Apple Watch Series 11 (GPS) 42mm — Rose Gold', cat: 'Wearables', store: 'Best Buy', url: 'https://www.bestbuy.com/product/apple-watch-series-11-gps-42mm-rose-gold-aluminum-case-with-light-blush-sport-band-s-m-rose-gold-2025/JJGCQLX9Z6/sku/6572706', sale: 319.99, usual: 399.00, signal: 'strong', evidence: 'Clearance price on this color, $79.01 under comparable value; other colors are only about $14 off.', source: 'Best Buy product page' },
  { name: 'Google Nest Learning Thermostat (4th gen)', cat: 'Smart Home', store: 'Best Buy', url: 'https://www.bestbuy.com/product/google-nest-learning-thermostat-4th-gen-with-nest-temperature-sensor-2nd-gen-polished-gold/JJ8T5CCSRL/sku/6587627', sale: 219.99, usual: 279.99, signal: 'strong', evidence: '$60 under the $279.99 regular price, sensor included.', source: 'Best Buy product page' },
  { name: 'Samsung 65" Class The Frame (2026)', cat: 'TVs', store: 'Best Buy', url: 'https://www.bestbuy.com/product/samsung-65-class-ls03h-series-the-frame-4k-uhd-samsungvision-ai-smart-tizen-tv-2026/JJGRF3HJXQ', sale: 999.99, usual: 1499.99, signal: 'new-low', evidence: 'MacRumors calls $999.99 a new low price for the 2026 Frame, $500 off.', source: 'Best Buy product page' },
  { name: 'Super Mario Party Jamboree + Jamboree TV — Switch 2 [Digital]', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/super-mario-party-jamboree-nintendo-switch-2-edition-jamboree-tv-nintendo-switch-2-digital/JCQ6HK5R68', sale: 59.99, usual: 79.99, signal: 'strong', evidence: '$20 off the $79.99 Switch 2 edition in Nintendo\u2019s Nov 22\u201329 promotion.', source: 'Best Buy product page' },
  { name: 'Horizon Forbidden West Complete Edition — PlayStation 5', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/horizon-forbidden-west-complete-edition-playstation-5/JXHQ3CJP6L?cmp=RMX', sale: 29.99, usual: 59.99, signal: 'strong', evidence: 'Half the $59.99 comparable value for the Complete Edition.', source: 'Best Buy product page' },
  { name: 'Marvel\u2019s Spider-Man 2 Standard Edition — PlayStation 5', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/marvels-spider-man-2-standard-edition-playstation-5/JXHQ3CCL82/sku/6566050?utm_source=meta&utm_medium=feed&fs=tox7xo', sale: 29.99, usual: 69.99, signal: 'strong', evidence: '57% off the $69.99 list; the offer runs through Dec 21 while supplies last.', source: 'Best Buy product page' },
  { name: 'Ghost of Y\u014dtei Complete Edition — PlayStation 5', cat: 'Gaming', store: 'Best Buy', url: 'https://www.bestbuy.com/product/ghost-of-yotei-complete-edition-for-playstation-5-playstation-5/JXHQ37Z6CR', sale: 49.99, usual: 69.99, signal: 'strong', evidence: '$20 off the Complete Edition at Best Buy, Amazon and Target.', source: 'Best Buy product page' },
  { name: 'Beats Solo 4 Bluetooth Wireless On-Ear Headphones — Warm White', cat: 'Audio', store: 'Target', url: 'https://www.target.com/p/beats-solo-4-bluetooth-wireless-on-ear-headphones/-/A-91975105', sale: 79.99, usual: 199.99, signal: 'strong', evidence: 'Target lists the Warm White color at $79.99 against a $199.99 regular price; other colors run to $99.99.', source: 'Target product page' },
  { name: 'Beats Studio Pro Bluetooth Wireless Headphones — Matte Pink', cat: 'Audio', store: 'Target', url: 'https://www.target.com/p/beats-studio-pro-bluetooth-wireless-headphones-black/-/A-89401490?preselect=94778650', sale: 139.99, usual: 349.99, signal: 'caution', evidence: 'Matte Pink reads $139.99 against a $349.99 regular anchor; judge the $139.99 final price, not the 60% headline.', source: 'Target product page' },
  { name: 'JBL Charge 6 Portable Speaker — Purple', cat: 'Audio', store: 'Target', url: 'https://www.target.com/p/jbl-charge-6-portable-speaker-purple/-/A-94602818', sale: 139.99, usual: 199.99, signal: 'strong', evidence: 'Target shows $139.99 with a $199.99 regular price on the Charge 6 listing.', source: 'Target product page' },
  { name: 'Bose QuietComfort Wireless Over-Ear Headphones (2nd Gen, Green)', cat: 'Audio', store: 'B&H Photo', url: 'https://www.bhphotovideo.com/c/product/1993090-REG/bose_895491_0300_quietcomfort_headphones_2nd_gen.html', sale: 199.00, usual: 359.00, signal: 'strong', evidence: 'B&H marks it in stock with Holiday Savings of $160.00 against the $359.00 struck-through price.', source: 'B&H Photo product page' },
  { name: 'Bose QuietComfort Wireless Noise-Canceling Earbuds (Black)', cat: 'Audio', store: 'B&H Photo', url: 'https://www.bhphotovideo.com/c/product/1847745-REG/bose_888507_0100_quietcomfort_wireless_noise_canceling_earbuds.html', sale: 129.00, usual: 179.00, signal: 'strong', evidence: 'B&H marks it in stock with Holiday Savings of $50.00 against the $179.00 struck-through price.', source: 'B&H Photo product page' },
  { name: 'Sonos Era 100 (Black)', cat: 'Audio', store: 'B&H Photo', url: 'https://www.bhphotovideo.com/c/product/1754561-REG/sonos_e10g1us1blk_era_100_speaker.html?sts=pi', sale: 179.00, usual: 219.00, signal: 'routine', evidence: 'B&H Holiday Savings is $40.00; a modest cut on a speaker that sees seasonal discounts.', source: 'B&H Photo product page' },
  { name: 'Instant Pot 6qt 9-in-1 Pressure Cooker Bundle', cat: 'Home', store: 'Target', url: 'https://www.target.com/p/instant-pot-6qt-9-in-1-pressure-cooker-bundle/-/A-90571185', sale: 59.99, usual: 139.99, signal: 'strong', evidence: 'Target product offer reads $59.99 in stock; the listing shows a $139.99 regular price for the bundle.', source: 'Target product page' },
  { name: 'Cuisinart Air Fryer Toaster Oven 7-in-1 CTOA-122NAS', cat: 'Home', store: 'Target', url: 'https://www.target.com/p/cuisinart-1800w-air-fryer-toaster-oven-stainless-steel-finish/-/A-92969684', sale: 99.99, usual: 229.99, signal: 'strong', evidence: 'Target lists $99.99 against a $229.99 regular price for the 1800W 7-in-1 model.', source: 'Target product page' },
  { name: 'Ninja 6 qt Foodi 5-in-1 DZ090GY 2-Basket Air Fryer', cat: 'Home', store: 'Target', url: 'https://www.target.com/p/ninja-foodi-dz090gy-6qt-2-basket-air-fryer-gray/-/A-94646347', sale: 99.99, usual: 179.99, signal: 'strong', evidence: 'Target product offer reads $99.99 in stock; the listing shows a $179.99 regular price.', source: 'Target product page' },
  { name: 'Keurig K-Mini Mate Single-Serve K-Cup Pod Coffee Maker', cat: 'Home', store: 'Target', url: 'https://www.target.com/p/keurig-k-mini-mate-single-serve-k-cup-pod-coffee-maker/-/A-94469594', sale: 49.99, usual: 79.99, signal: 'strong', evidence: 'Target lists $49.99 against a $79.99 regular price for the K-Mini Mate.', source: 'Target product page' },
  { name: 'MSI Vector 16 HX AI RTX 5070 Ti Gaming Laptop', cat: 'Laptops & Tablets', store: 'Newegg', url: 'https://www.newegg.com/msi-16-0-geforce-rtx-5070-ti-laptop-gpu-fhd-16gb-memory-512-gb-nvme-ssd-512gb-hdd/p/2WC-000C-0JJ10?item=2WC-000C-0JJ10&utm_source=facebook&utm_medium=organic+shopping&utm_campaign=snc-facebook-api-dpa-_-gaming+laptops-_-msi-_-2WC000C0JJ10&source=region&negg_topt=1&country=US', sale: 1599.00, usual: 1999.00, signal: 'strong', evidence: 'Newegg Black Friday pricing lists $1,599.00 against a $1,999.00 regular price through Nov 28.', source: 'Newegg product page' },
  { name: 'Lenovo V15 G6 ARP Ryzen 7 Laptop', cat: 'Laptops & Tablets', store: 'Newegg', url: 'https://www.newegg.com/lenovo-v-series-15-6-fhd-non-touch-screen-amd-ryzen-7-170-amd-radeon-680m-16gb-memory-512-gb-pcie-gen4-qlc-ssd-business-black/p/N82E16834840857?utm_medium=affiliate&AFFID=3671594&utm_campaign=afc-ran-com-_-WePC-_-Blog&AFFNAME=WePC&ACRID=1&ASUBID=&ASID=&ranMID=44583&ranEAID=3671594&utm_source=afc-WePC&utm_content=Blog&ranSiteID=pCzgtJvo0eI-DQ8DvhEsKjjuKay.hbJE1Q', sale: 699.99, usual: 899.99, signal: 'strong', evidence: 'Newegg shows Save $200.00 on the $899.99 regular price for this 16GB / 512GB configuration.', source: 'Newegg product page' },
  { name: 'Acer Aspire Lite 16 Core Ultra 5 Laptop', cat: 'Laptops & Tablets', store: 'Newegg', url: 'https://www.newegg.com/acer-america-aspire-lite-16-16-0-wuxga-non-touch-screen-intel-core-ultra-5-225h-intel-arc-130t-16gb-lpddr5-memory-512gb-nvme-ssd-light-silver/p/N82E16834360455', sale: 599.99, usual: 899.00, signal: 'strong', evidence: 'Newegg product offer reads $599.99; a dated laptop roundup printed the same configuration at $899 now $599 at Newegg.', source: 'Newegg product page' },
  { name: 'Samsung Galaxy Watch8 40mm Graphite Wi-Fi/Bluetooth', cat: 'Wearables', store: 'Samsung', url: 'https://www.samsung.com/us/watches/galaxy-watch8/buy/galaxy-watch8-40mm-graphite-wi-fi-bluetooth-sku-sm-l320ndadxaa/?CID=afl-ecomm-rkt-cha-040122-url_PhoneArena&utm_source=url_PhoneArena&utm_medium=affiliate&utm_campaign=1&utm_content=3476110&rktevent=PhoneArena_yKv3sXRyQZk-FpqRJmZGEt4HvNyOCbWAVw&ranMID=47773&ranEAID=yKv3sXRyQZk&ranSiteID=yKv3sXRyQZk-FpqRJmZGEt4HvNyOCbWAVw', sale: 199.99, usual: 299.99, signal: 'strong', evidence: 'Samsung product offer reads $199.99; Samsung wearables list shows $299.99 for the same 40mm Graphite model.', source: 'Samsung product page' },
  { name: 'Garmin vivoactive 5', cat: 'Wearables', store: 'Target', url: 'https://www.target.com/p/garmin-vivoactive-5/-/A-93796317', sale: 169.99, usual: 249.99, signal: 'strong', evidence: 'Target lists $169.99 against a $249.99 regular price.', source: 'Target product page' },
  { name: 'Garmin Venu 3', cat: 'Wearables', store: 'Target', url: 'https://www.target.com/p/garmin-venu-3/-/A-93796574', sale: 299.99, usual: 449.99, signal: 'strong', evidence: 'Target lists $299.99 against a $449.99 regular price.', source: 'Target product page' },
  { name: 'ecobee Smart Thermostat Essential', cat: 'Smart Home', store: 'Target', url: 'https://www.target.com/p/ecobee-smart-thermostat-essential/-/A-94604299', sale: 109.99, usual: 139.99, signal: 'routine', evidence: 'Target product offer reads $109.99 in stock against a $139.99 regular price; a modest $30 cut.', source: 'Target product page' },
  { name: 'eufy Indoor Cam E30 White', cat: 'Smart Home', store: 'Target', url: 'https://www.target.com/p/eufy-indoor-cam-e30-white/-/A-1005925336', sale: 49.99, usual: 69.99, signal: 'strong', evidence: 'Target listing shows $49.99 against a $69.99 regular price; the page notes it is sold and shipped by Anker.', source: 'Target product page' },
  { name: 'Ring Outdoor Cam Pro Plug', cat: 'Smart Home', store: 'Target', url: 'https://www.target.com/p/outdoor-cam-pro-plug/-/A-95088136', sale: 129.99, usual: 199.99, signal: 'strong', evidence: 'Target lists $129.99 against a $199.99 regular price for the plug-in Ring outdoor camera.', source: 'Target product page' }
];

function money(n) {
  return '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function pctOf(d) { return Math.round((1 - d.sale / d.usual) * 100); }
function saveOf(d) { return d.usual - d.sale; }
function scoreOf(d) {
  return pctOf(d) + SIGNALS[d.signal].bonus + Math.min(saveOf(d) / 50, 10);
}

var grid = document.getElementById('dealGrid');
var emptyState = document.getElementById('emptyState');
var resultCount = document.getElementById('resultCount');
var searchInput = document.getElementById('searchInput');
var categorySelect = document.getElementById('categorySelect');
var storeSelect = document.getElementById('storeSelect');
var discountSelect = document.getElementById('discountSelect');
var signalSelect = document.getElementById('signalSelect');
var sortSelect = document.getElementById('sortSelect');

function fillSelect(select, values, allLabel) {
  var all = document.createElement('option');
  all.value = 'all';
  all.textContent = allLabel;
  select.appendChild(all);
  values.forEach(function (v) {
    var o = document.createElement('option');
    o.value = v;
    o.textContent = v;
    select.appendChild(o);
  });
}

var categories = [];
var stores = [];
DEALS.forEach(function (d) {
  if (categories.indexOf(d.cat) === -1) categories.push(d.cat);
  if (stores.indexOf(d.store) === -1) stores.push(d.store);
});
categories.sort();
stores.sort();
fillSelect(categorySelect, categories, 'All categories');
fillSelect(storeSelect, stores, 'All stores');

document.getElementById('statDeals').textContent = String(DEALS.length);
document.getElementById('statStores').textContent = String(stores.length);
var bestSave = 0;
DEALS.forEach(function (d) { if (saveOf(d) > bestSave) bestSave = saveOf(d); });
document.getElementById('statBest').textContent = money(bestSave);

function currentList() {
  var q = searchInput.value.trim().toLowerCase();
  var cat = categorySelect.value;
  var store = storeSelect.value;
  var minPct = Number(discountSelect.value);
  var sig = signalSelect.value;
  var list = DEALS.filter(function (d) {
    if (cat !== 'all' && d.cat !== cat) return false;
    if (store !== 'all' && d.store !== store) return false;
    if (sig !== 'all' && d.signal !== sig) return false;
    if (pctOf(d) < minPct) return false;
    if (q) {
      var hay = (d.name + ' ' + d.cat + ' ' + d.store).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
  var mode = sortSelect.value;
  list.sort(function (a, b) {
    if (mode === 'pct') return pctOf(b) - pctOf(a) || saveOf(b) - saveOf(a);
    if (mode === 'save') return saveOf(b) - saveOf(a);
    if (mode === 'low') return a.sale - b.sale;
    if (mode === 'high') return b.sale - a.sale;
    return scoreOf(b) - scoreOf(a) || pctOf(b) - pctOf(a);
  });
  return list;
}

function render() {
  var list = currentList();
  grid.textContent = '';
  list.forEach(function (d) {
    var card = document.createElement('article');
    card.className = 'card';

    var top = document.createElement('div');
    top.className = 'card-top';
    var cat = document.createElement('span');
    cat.className = 'cat';
    cat.textContent = d.cat;
    var sig = document.createElement('span');
    sig.className = 'badge sig-' + d.signal;
    sig.textContent = SIGNALS[d.signal].label;
    top.appendChild(cat);
    top.appendChild(sig);
    card.appendChild(top);

    var h = document.createElement('h3');
    h.textContent = d.name;
    card.appendChild(h);

    var store = document.createElement('p');
    store.className = 'store';
    store.textContent = 'at ' + d.store;
    card.appendChild(store);

    var prices = document.createElement('div');
    prices.className = 'prices';
    var now = document.createElement('span');
    now.className = 'price-now';
    now.textContent = money(d.sale);
    var was = document.createElement('span');
    was.className = 'price-was';
    was.textContent = money(d.usual);
    var pct = document.createElement('span');
    pct.className = 'badge pct';
    pct.textContent = '-' + pctOf(d) + '%';
    var save = document.createElement('span');
    save.className = 'save';
    save.textContent = 'Save ' + money(saveOf(d));
    prices.appendChild(now);
    prices.appendChild(was);
    prices.appendChild(pct);
    prices.appendChild(save);
    card.appendChild(prices);

    var ev = document.createElement('p');
    ev.className = 'evidence';
    ev.textContent = d.evidence;
    card.appendChild(ev);

    var checked = document.createElement('p');
    checked.className = 'checked';
    checked.textContent = 'Price checked ' + CHECKED + ' · ' + d.source;
    card.appendChild(checked);

    var actions = document.createElement('div');
    actions.className = 'card-actions';
    var link = document.createElement('a');
    link.className = 'store-link';
    link.href = d.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'View at ' + d.store;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'details-btn';
    btn.textContent = 'Details';
    btn.addEventListener('click', function () { openModal(d); });
    actions.appendChild(link);
    actions.appendChild(btn);
    card.appendChild(actions);

    grid.appendChild(card);
  });
  emptyState.hidden = list.length !== 0;
  resultCount.textContent = list.length + ' of ' + DEALS.length + ' deals shown';
}

var backdrop = document.getElementById('modalBackdrop');
function openModal(d) {
  document.getElementById('modalCat').textContent = d.cat;
  document.getElementById('modalTitle').textContent = d.name;
  document.getElementById('modalStore').textContent = 'Sold at ' + d.store;
  document.getElementById('modalSale').textContent = money(d.sale);
  document.getElementById('modalUsual').textContent = money(d.usual);
  document.getElementById('modalPct').textContent = '-' + pctOf(d) + '% · Save ' + money(saveOf(d));
  var sig = document.getElementById('modalSignal');
  sig.className = 'badge sig-' + d.signal;
  sig.textContent = SIGNALS[d.signal].label;
  document.getElementById('modalEvidence').textContent = d.evidence;
  document.getElementById('modalChecked').textContent =
    'Sale price ' + money(d.sale) + ' and usual price ' + money(d.usual) +
    ' read on ' + CHECKED + ' from the ' + d.source + '. Prices can change after that; the store page decides.';
  var link = document.getElementById('modalLink');
  link.href = d.url;
  link.textContent = 'View at ' + d.store;
  backdrop.hidden = false;
  document.getElementById('modalClose').focus();
}
function closeModal() { backdrop.hidden = true; }
document.getElementById('modalClose').addEventListener('click', closeModal);
backdrop.addEventListener('click', function (e) { if (e.target === backdrop) closeModal(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

[searchInput, categorySelect, storeSelect, discountSelect, signalSelect, sortSelect].forEach(function (el) {
  el.addEventListener('input', render);
  el.addEventListener('change', render);
});

// Screenshot presets (?shot=N): deterministic views for the entry shots.
var shot = new URLSearchParams(window.location.search).get('shot');
if (shot === '2') {
  categorySelect.value = 'Gaming';
} else if (shot === '3') {
  sortSelect.value = 'pct';
} else if (shot === '4') {
  storeSelect.value = 'Walmart';
}
render();
if (shot === '3') {
  var tcl = DEALS.filter(function (d) { return d.name.indexOf('TCL 65') === 0; })[0];
  if (tcl) openModal(tcl);
}
