export default function RegisterForm() {
  return (
    <form>
      <input type="text" placeholder="Username" required />
      <br />

      <input type="email" placeholder="Email" required />
      <br />

      <input type="password" placeholder="Password" required />
      <br />

      <button type="submit">Register</button>
    </form>
  );
}
