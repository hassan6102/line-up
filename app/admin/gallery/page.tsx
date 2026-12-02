'use client'
import { ResourceManager } from '@/components/admin/resource-manager'
export default function Page() {
  return <ResourceManager collection="gallery" title="معرض الصور" desc="إضافة الصور بروابطها (https) وتصنيفها وترتيبها." singular="صورة"
    titleKey="caption" subtitleKey="category" imageKey="imageUrl" orderable
    defaults={{ imageUrl: '', caption: '', category: 'العيادة', visible: true }}
    fields={[
      { key: 'imageUrl', label: 'الصورة', type: 'image', required: true }, { key: 'caption', label: 'الوصف', type: 'text', required: true },
      { key: 'category', label: 'التصنيف', type: 'select', options: ['العيادة', 'الأجهزة', 'الجلسات', 'الفريق'] },
      { key: 'visible', label: 'الظهور', type: 'boolean', hint: 'إظهار الصورة' },
    ]} />
}
