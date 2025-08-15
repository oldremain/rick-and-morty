import { NavLink } from "react-router";
import logo from "../../assets/img/logo.png";
import s from "./Header.module.css";

export const Header = () => {
  const getActiveStyles = ({ isActive }) =>
    isActive ? { fontWeight: "bold" } : {};

  return (
    <div className={s.container}>
      <NavLink to={"/"}>
        <img className={s.logo} src={logo} alt="logotype" />
      </NavLink>
      <NavLink to={"/"} className={s.headerLink} style={getActiveStyles}>
        Home
      </NavLink>
      <NavLink
        to={"/characters"}
        className={s.headerLink}
        style={getActiveStyles}
      >
        Characters
      </NavLink>
      <NavLink
        to={"/locations"}
        className={s.headerLink}
        style={getActiveStyles}
      >
        Locations
      </NavLink>
      <NavLink
        to={"/episodes"}
        className={s.headerLink}
        style={getActiveStyles}
      >
        Episodes
      </NavLink>
    </div>
  );
};
