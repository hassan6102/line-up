import { PageHead } from '@/components/admin/ui'

export default function Page() {
  return <>
    <PageHead title="محتوى الموقع" desc="تُعدّل النصوص ومعلومات التواصل من ملفات الكود ثم تُنشر نسخة جديدة." />
    <section className="adm-card adm-pad">
      <h3>تعديل محتوى الموقع</h3>
      <p>افتح الملف التالي وعدّل النصوص والصور ومعلومات التواصل:</p>
      <p><code dir="ltr">lib/types/defaults.ts</code></p>
      <p>بعد الحفظ، انشر التعديلات على GitHub لتصل إلى الموقع.</p>
    </section>
  </>
}
