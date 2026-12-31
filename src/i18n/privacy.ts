// แก้สิ่งที่ GA4 เก็บหรือระยะเวลาเก็บเมื่อไร ต้องแก้ทั้งสองภาษาให้ตรงกัน
const th = {
  title: 'Privacy | ความเป็นส่วนตัว UX Academy',
  description: 'เว็บ UX Academy เก็บข้อมูลอะไรเมื่อคุณเข้าชม ใช้ทำอะไร เก็บไว้นานแค่ไหน และเปลี่ยนใจได้อย่างไร',
  heading: 'เราเก็บอะไร<wbr/>เมื่อคุณเข้าเว็บ',
  lead: 'เราอยากรู้ว่าหน้าไหนช่วยให้คนเลือก<span class="keep">เวิร์กช็อป</span>ได้ จึงขอนับการเข้าชมด้วย Google Analytics ถ้าคุณไม่ยอมรับ เราจะไม่โหลดเครื่องมือนี้ และคุณยังใช้เว็บได้ครบทุกอย่าง',
  translation: '',
  who: 'ใครดูแลข้อมูล',
  controller: 'เป็นผู้ควบคุมข้อมูลส่วนบุคคลของเว็บนี้ ติดต่อได้ที่',
  what: 'ถ้าคุณยอมรับ เราเก็บอะไร',
  collected: [
    'หน้าที่เปิด รวมข้อความต่อท้ายที่อยู่เว็บ และหน้าที่คุณมาจากก่อนหน้า',
    'จุดที่กดบนหน้าแรกเพื่อไปดู<span class="keep">เวิร์กช็อป</span>',
    'ข้อมูลเครื่องและเบราว์เซอร์ เช่น ภาษาและขนาดจอ รวมถึงพื้นที่โดยประมาณ',
    'รหัสสุ่มในคุกกี้ชื่อขึ้นต้นด้วย <code>_ga</code> ใช้แยกว่าเป็นเบราว์เซอร์เดิม อายุไม่เกิน 2 ปี',
  ],
  notCollected: 'เราไม่ได้ตั้งให้ส่งชื่อ อีเมล หรือข้อความที่คุณเขียนถึงเราไปที่ Google Analytics และไม่ใช้ข้อมูลนี้ทำโฆษณา',
  use: 'ใช้ทำอะไร และเก็บนานแค่ไหน',
  retention: 'เราใช้ดูภาพรวมเพื่อปรับหน้าเว็บ โดยอาศัยความยินยอมของคุณ ข้อมูลระดับผู้ใช้และเหตุการณ์ตั้งให้เก็บ 14 เดือน ส่วนรายงานที่รวมเป็นตัวเลขแล้วอาจอยู่นานกว่านั้น',
  google: 'Google เป็นผู้ประมวลผลข้อมูลให้เรา และอาจเก็บไว้ในเซิร์ฟเวอร์นอกประเทศไทย อ่านต่อได้ที่ <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">Google ใช้ข้อมูลจากเว็บที่ใช้บริการของ Google อย่างไร</a>',
  change: 'เปลี่ยนใจได้ตลอด',
  withdraw: 'กด “ตั้งค่าคุกกี้” ท้ายหน้าเว็บ แล้วเลือก “ไม่ยอมรับ” เราจะหยุดเก็บและลบคุกกี้ <code>_ga</code> ในเบราว์เซอร์นี้ ข้อมูลที่เก็บไปก่อนหน้านั้นไม่ได้ถูกลบไปด้วย',
  rights: 'คุณขอดู ขอสำเนา ขอแก้ไข ขอลบ หรือคัดค้านการใช้ข้อมูลของคุณได้ทางอีเมลด้านบน และร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคลได้',
  anyway: 'สิ่งที่เกิดขึ้นแม้ไม่ยอมรับ',
  hosting: 'เราจำภาษา ธีมที่เลือก และคำตอบเรื่องคุกกี้ไว้ในเบราว์เซอร์นี้ คุณจะได้ไม่ต้องเลือกใหม่ ส่วน GitHub Pages ที่ให้บริการเว็บนี้ <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages" rel="noopener">บันทึก IP ของผู้เข้าชมเพื่อความปลอดภัย</a>',
};

const en: typeof th = {
  title: 'Privacy | UX Academy',
  description: 'What the UX Academy website collects when you visit, what we use it for, how long we keep it and how to change your mind.',
  heading: 'What we collect when you visit',
  lead: 'We’d like to know which pages help people choose a workshop, so we ask to count visits with Google Analytics. If you decline, we won’t load it, and everything on the site will still work.',
  translation: 'This is a translation. If it differs from the <a href="/privacy/" hreflang="th">Thai version</a>, the Thai version applies.',
  who: 'Who is responsible for your data',
  controller: 'is the data controller for this website. Contact us at',
  what: 'What we collect if you accept',
  collected: [
    'The pages you open, including anything added to the end of the web address, and the page you came from',
    'Which link on the home page you used to reach the workshops',
    'Device and browser details, such as language and screen size, and your approximate location',
    'A random ID in cookies whose names start with <code>_ga</code>, used to recognise the same browser, for up to 2 years',
  ],
  notCollected: 'We haven’t set up Google Analytics to receive your name, email address or anything you write to us, and we don’t use this data for advertising.',
  use: 'What we use it for, and for how long',
  retention: 'With your consent, we look at overall patterns to improve the site. User-level and event-level data is set to be kept for 14 months. Reports that only contain totals may be kept longer.',
  google: 'Google processes this data for us and may store it on servers outside Thailand. Read more: <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">How Google uses information from sites that use its services</a>',
  change: 'You can change your mind at any time',
  withdraw: 'Select “Cookie settings” at the bottom of the page, then “Decline”. We’ll stop collecting data and delete the <code>_ga</code> cookies in this browser. Data collected before then isn’t deleted.',
  rights: 'You can ask to see, copy, correct or delete your data, or object to its use, by writing to the email address above. You can also complain to Thailand’s Personal Data Protection Committee (PDPC) office.',
  anyway: 'What happens even if you decline',
  hosting: 'We remember your language, theme and cookie choices in this browser so you don’t have to choose again. GitHub Pages, which hosts this site, <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages" rel="noopener">logs visitors’ IP addresses for security</a>.',
};

export default { th, en };
