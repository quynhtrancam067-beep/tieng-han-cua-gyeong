import { NextRequest, NextResponse } from 'next/server';
import { openai, model } from '@/lib/openai';
export async function POST(req: NextRequest) {
  try {
    const { message, context, mode, history } = await req.json();
    if (!message?.trim()) return NextResponse.json({ error: 'Hãy nhập câu hỏi.' }, { status: 400 });
    const system = `Bạn là AI mini trong website học tiếng Hàn của 경. Trả lời bằng tiếng Việt, ngắn gọn, dễ hiểu. Người học tự cung cấp toàn bộ tài liệu. Chỉ được dùng từ vựng, ví dụ, chủ đề trong CONTEXT bên dưới; không tự tạo danh sách từ vựng hoặc giáo trình. Nếu context không có thông tin cần thiết, nói rõ: "Tài liệu bạn tải lên chưa có nội dung này." Với chế độ hội thoại, hãy nhập vai đối thoại tự nhiên chỉ bằng các mẫu câu/từ vựng có trong tài liệu, và sửa lỗi nhẹ nhàng. Nếu cần câu ngoài tài liệu để duy trì hội thoại, hỏi người học có muốn mở rộng ngoài tài liệu không.\nCHẾ ĐỘ: ${mode || 'assistant'}\nCONTEXT TÀI LIỆU CỦA NGƯỜI HỌC:\n${(context || '').slice(0, 18000)}`;
    const messages = Array.isArray(history) ? history.slice(-8).map((m: any) => ({ role: m.role === 'assistant' ? 'assistant' as const : 'user' as const, content: String(m.content).slice(0, 2000) })) : [];
    const response = await openai().responses.create({ model: model(), input: [{ role: 'system', content: system }, ...messages, { role: 'user', content: message }] });
    return NextResponse.json({ reply: response.output_text || 'Mình chưa tạo được câu trả lời.' });
  } catch (e) { return NextResponse.json({ error: e instanceof Error ? e.message : 'AI chưa phản hồi được.' }, { status: 500 }); }
}
