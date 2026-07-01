import "./globals.css";

export const metadata = {
  title: "沐爪宠物洗护 | 温柔专业的宠物洗护店",
  description:
    "沐爪宠物洗护提供猫狗洗澡、基础护理、造型修剪、皮毛养护和预约到店服务。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
