import { CopyButton } from '../components/CopyButton';
import { TextLink } from '../components/TextLink';
import { email } from '../data/contact';

const inquiries = [
  { title: '채용·면접 제안', text: '회사와 팀, 포지션을 알려주시면 제안 내용을 확인할게요.', label: 'Hiring Inquiry' },
  { title: '프로젝트 협업 문의', text: '프로젝트 개요와 필요한 작업 범위, 희망 일정을 알려주세요.', label: 'Project Inquiry' },
];

export function Contact() {
  return (
    <div className="wrap contact-page">
      <section className="contact-intro" aria-labelledby="contact-title">
        <p className="eyebrow">김영훈 · BX 디자이너</p>
        <h1 id="contact-title" lang="en">Contact</h1>
        <div className="email-row">
          <TextLink href={`mailto:${email}`} className="quiet-link" lang="en">{email}</TextLink>
          <CopyButton label="Copy Email" value={email} confirmation="이메일 주소를 복사했어요." />
        </div>
      </section>
      <div className="inquiry-grid">
        {inquiries.map(({ title, text, label }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
            <TextLink href={`mailto:${email}?subject=${encodeURIComponent(`[${title}]`)}`} className="button" lang="en">{label}</TextLink>
          </section>
        ))}
      </div>
    </div>
  );
}
