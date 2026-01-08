import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Profile() {
  const { user } = useContext(AuthContext);
  return <pre>{JSON.stringify(user, null, 2)}</pre>;
}
