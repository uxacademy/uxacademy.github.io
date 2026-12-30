// คำแปลของภาพใน public/brand/lesson/ ภาษาไทยอยู่ในไฟล์ภาพ text เรียงตาม <text> ในไฟล์
const art: Record<string, { title: string; text: string[] }> = {
  understand: { title: 'Sky describes their last ticket booking while Coral listens and takes notes', text: [] },
  define: { title: 'Coral gathers what users worry about and want, and puts it in order of importance', text: [] },
  design: { title: 'Mint sketches several screens to compare the options', text: [] },
  test: { title: 'Sky tries a prototype on a phone while Honey observes', text: [] },
  interview: { title: 'Coral asks what Sky did after booking. Sky took a screenshot and messaged the page to check', text: ['After you booked,', 'what did you do?', 'Took a screenshot,', 'then asked them'] },
  journey: { title: 'Pick a date, book, worry while waiting for the result, then find the ticket and go in', text: ['Did I get it?', 'Pick', 'Book', 'Wait', 'Find', 'Enter'] },
  ia: { title: 'Home splits into Concerts, My tickets and Account. Ticket CT–024 is under My tickets', text: ['Home', 'Concerts', 'My tickets', 'Account', 'CT–024'] },
  heuristics: { title: 'Screens show the status and the next step while booking, once booked, and when booking fails', text: ['Booking…', 'Please wait', 'Booked', 'View ticket', 'Not booked', 'Try again'] },
  prototype: { title: 'Tap Book, see the booking confirmed, then tap View to open concert ticket CT–024', text: ['6 Mar', 'Book', 'Booked', 'View', 'CT–024'] },
  testing: { title: 'Sky opens Account, goes back, then opens ticket CT–024 from My tickets while Honey observes', text: ['Home', 'Account', 'Back', 'My tickets', 'CT–024'] },
};

export function translateArt(name: string, svg: string) {
  const { title, text } = art[name] ?? {};
  let i = 0;
  const out = svg
    .replace(/(<title[^>]*>)[^<]*/, `$1${title}`)
    .replace(/(<text[^>]*>)[^<]*/g, (_, tag) => tag + text?.[i++]);
  if (!title || i !== text.length) throw new Error(`src/i18n/art.ts: ข้อความของ ${name} ไม่ตรงกับไฟล์ภาพ`);
  return out;
}
