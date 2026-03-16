import { useState } from "react";

const AddUser = () => {

    const [Data, setData] = useState([
        { name: "Aarav Patel", email: "aaravpatel@gmail.com" },
        { name: "Riya Sharma", email: "riyasharma@gmail.com" },
        { name: "Vivan Mehta", email: "vivanmehta@gmail.com" },
    ]);

    function Add() {
        let arr = [...Data];

        arr.push({ name: "Ananya Gupta", email: "ananyagupta@gmail.com" });

        if (Data[5]?.name === "Ananya Gupta") {
            return;
        }

        setData(arr);
    }

    function Add2() {
        let arr = [...Data];
        arr.push({ name: "Arjun Singh", email: "arjunsingh@gmail.com" });
        arr.push({ name: "Diya Shah", email: "diyashah@gmail.com" });
            if (Data[4]?.name === "Diya Shah" || Data[5]?.name === "Arjun Singh") {
                return;

            }
        setData(arr);
    }

    return (
        <>
            <section className="flex justify-center items-center flex-wrap gap-6 my-10">

                {Data.map((user) => {
                    return (
                        <div className="bg-[#555] rounded-xl w-full h-auto max-w-sm p-2 text-center text-2xl font-bold flex flex-col gap-2">
                            <h1 className="bg-[#222] px-4 py-2 rounded-xl">{user.name}</h1>
                            <h1 className="bg-[#222] px-4 py-2 rounded-xl">{user.email}</h1>
                        </div>
                    );
                })}



            </section>
            <div className="flex items-center justify-center">
                <button className="bg-orange-400 py-2 px-4 text-center rounded-lg active:bg-orange-200 mb-10" onClick={Add}>
                    Add One More User
                </button>
            </div>
            <div className="flex items-center justify-center">
                <button className="bg-orange-400 py-2 px-4 text-center rounded-lg active:bg-orange-200" onClick={Add2}>
                    Add Two More User
                </button>
            </div>
        </>
    )
}

export default AddUser;