import { z } from "zod";

export const registerValidator = z.object({
  username: z.string().min(4, "กรุณากรอกอย่างน้อย4ตัว"),
  password: z.string().min(6, "กรุณากรอกอย่างน้อย6ตัว"),
  email: z.email("อีเมลไม่ถูกต้อง"),
  phone: z.string().regex(/^[0-9]{10}$/, "ต้องใส่ตัวเลข10ตัว"),
});
