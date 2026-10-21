export type QuoteCategory = 'blessing' | 'dharma' | 'cheer'

export interface Quote {
  text: string
  category: QuoteCategory
}

// Short, well-known Thai blessings, Buddhist proverbs and encouragement.
// Kept short so they stay readable on a phone screen for older eyes.
export const QUOTES: Quote[] = [
  // พร / blessings
  { text: 'ขอให้มีความสุข สุขภาพแข็งแรง ตลอดวันนะคะ', category: 'blessing' },
  { text: 'ขอให้วันนี้เป็นวันที่ดี มีแต่สิ่งดี ๆ เข้ามา', category: 'blessing' },
  { text: 'อรุณสวัสดิ์ ขอให้สดใสทั้งวัน', category: 'blessing' },
  { text: 'ขอให้คิดสิ่งใด สมความปรารถนาทุกประการ', category: 'blessing' },
  { text: 'ขอให้ร่ำรวย เงินทองไหลมาเทมา', category: 'blessing' },
  { text: 'ขอให้โชคดี มีความสุขทุก ๆ วัน', category: 'blessing' },
  { text: 'ยิ้มรับวันใหม่ ด้วยหัวใจที่สดใส', category: 'blessing' },
  { text: 'ขอให้ปลอดภัย สุขกาย สบายใจ', category: 'blessing' },
  { text: 'รักษาสุขภาพด้วยนะ คิดถึงเสมอ', category: 'blessing' },
  { text: 'ขอให้มีแต่รอยยิ้ม ตลอดทั้งวัน', category: 'blessing' },

  // ธรรมะ / dharma
  { text: 'ทำดีได้ดี ทำชั่วได้ชั่ว', category: 'dharma' },
  { text: 'สติมา ปัญญาเกิด', category: 'dharma' },
  { text: 'ตนแล เป็นที่พึ่งแห่งตน', category: 'dharma' },
  { text: 'ความสุขที่แท้จริง อยู่ที่ใจของเรา', category: 'dharma' },
  { text: 'ปล่อยวาง แล้วใจจะเบา', category: 'dharma' },
  { text: 'โกรธคือโง่ โมโหคือบ้า', category: 'dharma' },
  { text: 'ใจเป็นนาย กายเป็นบ่าว', category: 'dharma' },
  { text: 'ให้อภัย คือของขวัญที่ให้ตัวเอง', category: 'dharma' },
  { text: 'อยู่กับปัจจุบัน ไม่ต้องกังวลอนาคต', category: 'dharma' },
  { text: 'ความพอดี คือความสุขที่ยั่งยืน', category: 'dharma' },
  { text: 'ทำบุญทำทาน จิตใจเบิกบาน', category: 'dharma' },
  { text: 'สวดมนต์ ไหว้พระ รับวันใหม่', category: 'dharma' },
  { text: 'คิดดี พูดดี ทำดี', category: 'dharma' },
  { text: 'ขอให้บุญรักษา พระคุ้มครอง', category: 'dharma' },

  // คำคม กำลังใจ / cheer
  { text: 'วันใหม่ โอกาสใหม่ เริ่มต้นใหม่ได้เสมอ', category: 'cheer' },
  { text: 'ยิ้มไว้ โลกจะยิ้มตอบ', category: 'cheer' },
  { text: 'ชีวิตสั้น อย่าลืมมีความสุข', category: 'cheer' },
  { text: 'ไม่ต้องรีบ แค่ไม่หยุดก็พอ', category: 'cheer' },
  { text: 'ขอบคุณสำหรับวันใหม่ที่ได้ลืมตาตื่น', category: 'cheer' },
  { text: 'หัวเราะวันละนิด จิตแจ่มใส', category: 'cheer' },
  { text: 'ครอบครัวคือกำลังใจที่ดีที่สุด', category: 'cheer' },
  { text: 'กาแฟหอม ๆ กับเช้าที่สดใส', category: 'cheer' },
  { text: 'สุขภาพดี ไม่มีขาย อยากได้ต้องดูแล', category: 'cheer' },
  { text: 'วันนี้ต้องดีกว่าเมื่อวาน', category: 'cheer' },
]

export function quotesOf(cat: QuoteCategory): Quote[] {
  return QUOTES.filter((q) => q.category === cat)
}
