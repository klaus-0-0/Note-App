import { useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import axios from "axios"
import config from "../config"
import exit from "../assets/exit.png"
import note from "../assets/chat.png"
import theme from "../assets/lighting.png"
import { useState } from "react";

function Home() {
    const navigate = useNavigate();
    const { isDarkMode, toggleTheme } = useTheme();
    const [notes, setNotes] = useState([]);
    const [refresh, setRefresh] = useState(false);

    const bgColor = isDarkMode ? "bg-gray-900" : "bg-cyan-200";
    const navBG = isDarkMode ? "bg-gray-700" : "bg-cyan-100";
    const textColor = isDarkMode ? "text-white" : "text-black";
    const border = isDarkMode ? "border-b border-gray-400" : "border-b border-gray-700";
    const cardBgColor = isDarkMode ? "bg-gray-700" : "bg-white";

    useEffect(() => {
        const fetch = async () => {
            try {
                const data = await axios.get(`${config.apiUrl}/fetchNotes`, {
                    headers: {
                        Authorization: `${localStorage.getItem("token")}`
                    }
                })
                console.log("notes", data.data);
                setNotes(data.data.notes);
            } catch (error) {
                console.error(error);
            }
        }
        fetch();
        setRefresh(false)
    }, [refresh]);

    const handleSignout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user-info");
        navigate("/login");
    }

    const handleNotes = async (noteID) => {
        if (!window.confirm("confirm delete?")) return;
        try {
            console.log("Deleting note ID:", noteID);
            const deletenote = await axios.delete(`${config.apiUrl}/deleteNotes`, {
                data: { noteID },
                headers: {
                    Authorization: `${localStorage.getItem("token")}`
                }
            });
            console.log("Delete success:", deletenote.data);
            setRefresh(true);
        } catch (error) {
            console.error("Delete failed:", error);
        }
    };

    return (
        <div className={`min-h-screen ${bgColor} ${textColor}`}>
            <nav className={`sticky top-0 z-50 p-4 shadow-xl flex items-center gap-3 ${navBG} ${textColor} ${border}`}>                <p className={`font-bold text-2xl ${textColor}`}>Notes</p>
                <div className="flex-1 items-center"></div>

                <div className="flex items-center gap-4">
                    <button
                        className="flex flex-col items-center"
                        onClick={toggleTheme}
                    >
                        <img src={theme} className="w-7 h-7 cursor-pointer"></img>
                        {isDarkMode ? 'dark' : 'light'}
                    </button>
                    <button className="flex flex-col items-center" onClick={() => navigate("/createnotes")}>
                        <img src={note} className="w-7 h-7 cursor-pointer"></img>
                        <p className="text-sm">Create Note</p>
                    </button>
                    <button className="flex flex-col items-center" onClick={() => handleSignout()}>
                        <img src={exit} className="w-7 h-7 cursor-pointer"></img>
                        <p className="text-sm">Signout</p>

                    </button>
                </div>
            </nav>

            <div className="p-6 flex flex-wrap gap-4">
                {notes.map((note, index) => (
                    <button
                        key={index}
                        className={`h-50 w-55 rounded-sm cursor-pointer shadow-xl hover:scale-105 transition-all duration-300 ${cardBgColor} ${textColor} text-left flex flex-col items-start`}
                        onClick={() => handleNotes(note.id)}
                    >
                        <h1 className={`font-bold border-b w-full p-2 text-left`}>title: {note.title}</h1>
                        <p className="text-sm p-2 text-left w-full">{note.content}</p>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default Home;