/** ✅ 로그인 버튼 컴포넌트 */
const LoginButton: React.FC<{
  onClick: () => void;
  icon: string;
  text: string;
  bgColor: string;
}> = ({ onClick, icon, text, bgColor }) => (
  <button className={`login-btn text-black-85 ${bgColor}`} onClick={onClick}>
    <img src={`imgs/Icon/${icon}`} alt={text} className="login-btn-icon" />
    <span className="login-btn-text">{text}</span>
  </button>
);

export default LoginButton;
