// الصور تُدار الآن كروابط https:// فقط (بدون رفع ملفات). نفس القيد مفروض في firestore.rules (optUrl).
export const IMAGE_URL_MAX = 800

/** يُرجع رسالة خطأ أو null. القيمة الفارغة مقبولة ما لم يكن الحقل مطلوباً. */
export function validateImageUrl(value: unknown, label: string, required = false): string | null {
  const v = String(value ?? '').trim()
  if (!v) return required ? `الحقل «${label}» مطلوب.` : null
  if (v.length > IMAGE_URL_MAX) return `رابط «${label}» طويل جداً.`
  if (!/^https:\/\/[^\s]+$/.test(v)) return `رابط «${label}» يجب أن يبدأ بـ https:// وبدون مسافات.`
  return null
}
