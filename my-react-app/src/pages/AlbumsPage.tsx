import { useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Button,
    Typography,
    CircularProgress,
    TextField,
    TableSortLabel,
    Card,
    CardContent,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import LogoutIcon from "@mui/icons-material/Logout";
import AddCircleIcon from "@mui/icons-material/AddCircle";

export default function AlbumsPage() {
    interface Album {
        userId: number;
        id: number;
        title: string;
    };

    interface UsuarioInfo {
        nombre: string;
        foto: string;
    };

    type AlbumKey = "id" | "title" | "userId";

    const [albums, setAlbums] = useState<Album[]>([]);
    const [visible, setVisible] = useState(10);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [orderBy, setOrderBy] = useState<AlbumKey>("id");
    const [order, setOrder] = useState<"asc" | "desc">("asc");

    const navigate = useNavigate();

    const usuariosMock: Record<number, UsuarioInfo> = {
        1: { nombre: "Valentina Ramírez", foto: "/src/assets/users/1.jpg" },
        2: { nombre: "Juan Sebastián Torres", foto: "/src/assets/users/2.jpg" },
        3: { nombre: "Laura Martínez", foto: "/src/assets/users/3.jpg" },
        4: { nombre: "Camilo Restrepo", foto: "/src/assets/users/4.jpg" },
        5: { nombre: "Mariana López", foto: "/src/assets/users/5.jpg" },
        6: { nombre: "Nicol Vargas", foto: "/src/assets/users/6.jpg" },
        7: { nombre: "Daniela Gómez", foto: "/src/assets/users/7.jpg" },
        8: { nombre: "Andrea Ríos", foto: "/src/assets/users/8.jpg" },
        9: { nombre: "Sofía Medina", foto: "/src/assets/users/9.jpg" },
        10: { nombre: "Mateo Castillo", foto: "/src/assets/users/10.jpg" },
    };

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/albums")
            .then((res) => res.json())
            .then((data) => {
                setAlbums(data);
                setLoading(false);
            });
    }, []);

    const handleVerMas = () => setVisible((prev) => prev + 10);

    const handleLogout = () => {
        localStorage.removeItem("auth");
        navigate("/");
    };


    const handleSort = (property: AlbumKey) => {
        const isAsc = orderBy === property && order === "asc";
        setOrder(isAsc ? "desc" : "asc");
        setOrderBy(property);
    };


    const sortedAlbums = [...albums].sort((a, b) => {
        const valueA = a[orderBy];
        const valueB = b[orderBy];
        if (valueA < valueB) return order === "asc" ? -1 : 1;
        if (valueA > valueB) return order === "asc" ? 1 : -1;
        return 0;
    });

    const filteredAlbums = sortedAlbums.filter((album) => {
        const titleMatch = album.title.toLowerCase().includes(search.toLowerCase());
        const userMatch = usuariosMock[album.userId].nombre
            .toLowerCase()
            .includes(search.toLowerCase());
        return titleMatch || userMatch;
    });

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center gap-4 bg-gray-50">
                <CircularProgress color="primary" />
                <Typography variant="h6">Cargando álbumes...</Typography>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-5 md:p-10 bg-gray-50 flex flex-col gap-8">
            <div className="flex justify-between items-center">
                <Typography variant="h4" className="font-bold text-gray-900">
                    Lista de Álbumes
                </Typography>

                <Button
                    variant="outlined"
                    onClick={handleLogout}
                    sx={{ textTransform: "none" }}
                    className="!border-[#713BD2] !text-[#713BD2] flex gap-2"
                >
                    Cerrar sesión
                    <LogoutIcon fontSize="small" />
                </Button>
            </div>
            <Card
                sx={{
                    borderRadius: "18px",
                    padding: "20px",
                    boxShadow: "0px 15px 40px rgba(0,0,0,0.15)",
                    backgroundColor: "white",
                }}
            >
                <CardContent
                    sx={{
                        padding: "20px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "28px",
                    }}
                >
                    <TextField
                        label="Buscar por título o usuario"
                        variant="outlined"
                        fullWidth
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <TableContainer component={Paper} className="shadow-lg rounded-xl overflow-hidden">
                        <div className="overflow-y-auto" style={{ maxHeight: "350px" }}>
                            <Table stickyHeader>
                                <TableHead>
                                    <TableRow className="bg-gray-200">
                                        <TableCell className="font-bold text-gray-700 w-[80px]">
                                            <TableSortLabel
                                                active={orderBy === "id"}
                                                direction={orderBy === "id" ? order : "asc"}
                                                onClick={() => handleSort("id")}
                                            >
                                                ID
                                            </TableSortLabel>
                                        </TableCell>

                                        <TableCell className="font-bold text-gray-700 w-[250px]">
                                            Usuario
                                        </TableCell>

                                        <TableCell className="font-bold text-gray-700">
                                            <TableSortLabel
                                                active={orderBy === "title"}
                                                direction={orderBy === "title" ? order : "asc"}
                                                onClick={() => handleSort("title")}
                                            >
                                                Título
                                            </TableSortLabel>
                                        </TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {filteredAlbums.slice(0, visible).map((album) => (
                                        <TableRow key={album.id} className="hover:bg-gray-50">
                                            <TableCell>{album.id}</TableCell>

                                            <TableCell>
                                                <div className="flex items-center gap-3 w-[250px]">
                                                    <img
                                                        src={usuariosMock[album.userId].foto}
                                                        alt={usuariosMock[album.userId].nombre}
                                                        className="w-8 h-8 rounded-full object-cover"
                                                    />
                                                    <span className="font-medium text-gray-800">
                                                        {usuariosMock[album.userId].nombre}
                                                    </span>
                                                </div>
                                            </TableCell>

                                            <TableCell>{album.title}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </TableContainer>

                    {visible < filteredAlbums.length && (
                        <div className="mt-2 flex justify-end">
                            <Button
                                variant="contained"
                                onClick={handleVerMas}
                                sx={{ textTransform: "none" }}
                                className="!bg-[#713BD2] flex items-center gap-2 !px-6 !py-2"
                            >
                                Ver más
                                <AddCircleIcon fontSize="small" />
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
