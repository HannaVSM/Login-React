import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import {
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Swal from "sweetalert2";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [intentado, setIntentado] = useState(false);
  const [errorCredenciales, setErrorCredenciales] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIntentado(true);
    setErrorCredenciales(false);

    if (usuario === "" || clave === "") return;

    setLoading(true);

    await new Promise((res) => setTimeout(res, 1500));

    if (usuario === "admin" && clave === "1234") {
      setLoading(false);
      navigate("/albums");
      localStorage.setItem("auth", "true");
    } else {
      setLoading(false);
      setErrorCredenciales(true);
    }
  };

  const handleRegistro = () => {
    Swal.fire({
      title: "Pronto disponible",
      text: "Esta opción es solo estética por ahora.",
      imageUrl: "/src/assets/gifs/gato.gif",
      imageWidth: 200,
      imageHeight: 200,
      confirmButtonColor: "#713BD2",
      imageAlt: "Gato Shrek",
    });
  };

  const handleOlvido = () => {
    Swal.fire({
    title: "No te preocupes",
    text: "Esta función aún no está activa, pero llegará pronto.",
    imageUrl: "/src/assets/gifs/gato.gif",
    imageWidth: 200,
    imageHeight: 200,
    confirmButtonColor: "#713BD2",
    imageAlt: "Gato Shrek",
  });
  };


  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">
      <div className="md:hidden w-full h-screen">
        <img
          src="/src/assets/img/fondo-mobile.png"
          alt="Imagen mobile"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="
        w-full md:w-1/2 
        flex flex-col 
        justify-center 
        items-center md:items-start 
        px-10 md:px-20 
        py-16 
        gap-10
        mt-0
      ">
        <div className="flex items-center gap-3 mb-6">
          <img
            src="/src/assets/img/logo.webp"
            alt="Logo"
            className="w-8 h-8 object-contain"
          />
          <Typography variant="h6" className="font-semibold text-gray-700">
            Administrador
          </Typography>
        </div>
        <div className="text-center md:text-left">
          <Typography variant="h3" className="font-bold text-gray-900">
            Hola,<br />qué gusto verte
          </Typography>
          <Typography className="text-gray-500 mt-2">
            Ingresa para continuar
          </Typography>
        </div>
        <form className="flex flex-col gap-6 max-w-sm w-full" onSubmit={handleSubmit}>
          <TextField
            label="Usuario"
            variant="outlined"
            fullWidth
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            error={usuario === "" && intentado}
            helperText={usuario === "" && intentado ? "El usuario es obligatorio" : ""}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon className="text-gray-500" />
                </InputAdornment>
              ),
              style: { borderRadius: "12px" },
            }}
          />

          <TextField
            label="Contraseña"
            type={showPassword ? "text" : "password"}
            variant="outlined"
            fullWidth
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            error={clave === "" && intentado}
            helperText={clave === "" && intentado ? "La contraseña es obligatoria" : ""}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon className="text-gray-500" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                    {showPassword ? (
                      <VisibilityOff className="text-gray-500" />
                    ) : (
                      <Visibility className="text-gray-500" />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
              style: { borderRadius: "12px" },
            }}
          />

          <div className="flex items-center justify-between text-sm w-full">
            <div className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 rounded text-purple-600" />
              <span className="text-gray-600">Recuérdame</span>
            </div>
            <a
              className="text-purple-600 cursor-pointer"
              onClick={handleOlvido}
            >
              ¿Olvidaste la contraseña?
            </a>
          </div>

          {errorCredenciales && (
            <Typography className="text-red-600 text-sm text-center">
              Usuario o contraseña incorrectos
            </Typography>
          )}

          <Button
            variant="contained"
            color="primary"
            type="submit"
            fullWidth
            disabled={loading}
            className="!py-3 !text-md !font-semibold !bg-[#713BD2]"
            sx={{
              color: "white",
              "&.Mui-disabled": {
                color: "white",
                backgroundColor: "#713BD2",
                opacity: 0.7,
              },
            }}
          >
            {loading ? "Cargando..." : "Entrar"}
          </Button>
        </form>

        <Typography className="text-gray-600 text-sm">
          ¿No tienes una cuenta? <span
            className="text-purple-600 cursor-pointer"
            onClick={handleRegistro}
          >
            Regístrate
          </span>
        </Typography>
      </div>
      <div className="hidden md:flex w-full md:w-1/2 p-10">
        <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl">
          <img
            src="/src/assets/img/fondo.webp"
            alt="Imagen desktop"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
