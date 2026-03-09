import { useAuth } from "../context/AuthContext";



export default function AuthOverlay({ onClose }) {
  const { login } = useAuth();
 


  function handleLogin() {
    login();     // salva login global
    onClose();   // fecha popup
  }

  return (
    <div className="auth-overlay">
      <div className="auth-card">
        <button className="auth-close" onClick={onClose}>✕</button>

        <h2>Entrar</h2>
        <p>Faça login para acessar seu perfil</p>

        <input type="email" placeholder="E-mail" />
        <input type="password" placeholder="Senha" />



        <button className="auth-login-btn" onClick={handleLogin}>
          Entrar
        </button>


        <span className="auth-footer">
          Não tem conta? Criar conta
        </span>
      </div>
    </div>
  );
}