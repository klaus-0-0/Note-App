import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import config from "../config";

function CreateNotes() {
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const { isDarkMode, toggleTheme } = useTheme();

    const bgColor = isDarkMode ? "bg-gray-900" : "bg-white";
    const textColor = isDarkMode ? "text-white" : "text-black";
    const inputBg = isDarkMode ? "bg-gray-700" : "bg-gray-100";

    const handleSubmit = async () => {
        try {
            const submit = await axios.post(`${config.apiUrl}/uploadNote`, {
                title,
                content,
            }, {
                headers: {
                    Authorization: `${localStorage.getItem("token")}`
                }
            });
            console.log("submission success", submit);
            setTitle("");
            setContent("");
        } catch (error) {
            console.error("note submission failed", error);
        }
    };

    return (
        <div className={`min-h-screen ${bgColor} ${textColor}`}>

            <div className={`p-1 flex justify-between items-center border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-300'}`}>
                <h1 className="text-xl font-bold">Create Note</h1>
                <div className=" gap-2">
                    <button onClick={() => navigate("/home")} className="p-2 h-5  cursor-pointer">
                        {"<<"}
                    </button>
                    <p className="text-sm">Back</p>

                </div>
            </div>


            <div className="p-6 max-w-2xl mx-auto">
                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={`w-full p-3 mb-4 rounded-lg ${inputBg} ${textColor} border-none outline-none`}
                />

                <textarea
                    placeholder="Content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className={`w-full p-3 mb-6 rounded-lg ${inputBg} ${textColor} border-none outline-none h-40 resize-none`}
                />

                <button
                    onClick={handleSubmit}
                    className="w-full p-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                >
                    Save Note
                </button>
            </div>
        </div>
    );
}

export default CreateNotes;