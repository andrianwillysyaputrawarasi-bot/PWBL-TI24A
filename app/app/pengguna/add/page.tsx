"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import axios from "axios";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "sonner";

export default function AddPage() {
  // buat hook "useState"
  // nama    >> output
  // setNama >> input
  const [nama, setNama] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // buat hook "useRouter" (untuk navigasi halaman)
  const router = useRouter();

  // buat fungsi untuk simpan data
  const handleSave = () => {
    // jika ada komponen yang tidak diisi
    if (nama === "" || username === "" || password === "") {
      toast.error("Lengkapi Seluruh Data", {
        position: "top-right",
        icon: <X className="w-5 h-5 text-white" />,
        classNames: {
          toast: "!bg-rose-500",
          title: "!text-white",
        },
      });
    }
    // jika seluruh komponen diisi
    else {
    }
    // alert(`Nama: ${nama}, Username: ${username}, Password: ${password}`);
    axios
      .post(
        "http://localhost:3001/api/pengguna",
        {
          nama: nama,
          username: username,
          password: password,
        },
        // { validateStatus: null },
      )
      .then((response) => {
        toast(response.data.massage);
      })
      .catch((error) => {
        toast.error(error.response.data.massage);
      });
  };

  // buat fungsi untuk batal
  const handleCancel = () => {
    // arahkan ke halaman tampil pengguna
    router.replace("/pengguna/view");
  };

  return (
    <>
      <title>Tambah Data Pengguna</title>
      <h1>Tambah Data Pengguna</h1>

      {/* area form tambah data pengguna */}
      <section className="grid sm:grid-cols-2 grid-cols-1 sm:gap-3 gap-2">
        <div className="flex flex-col gap-2 p-2">
          <label>Nama Pengguna</label>
          <Input
            maxLength={100}
            placeholder="Isi Nama Pengguna"
            className="px-2 py-5 border-slate-400 focus:ring-3! 
          focus:ring-sky-500!"
            onChange={(e) => setNama(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2 p-2">
          <label>Username Pengguna</label>
          <Input
            maxLength={50}
            placeholder="Isi Username Pengguna"
            className="px-2 py-5 border-slate-400 focus:ring-3! 
          focus:ring-sky-500!"
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2 p-2">
          <label>Password Pengguna</label>
          <Input
            type="password"
            maxLength={255}
            placeholder="Isi Password Pengguna"
            className="px-2 py-5 border-slate-400 focus:ring-3! 
          focus:ring-sky-500!"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
      </section>

      {/* buat area tombol */}
      <section className="flex flex-row gap-2 py-5 px-2">
        <Button className="w-30 py-5 rounded-full" onClick={handleSave}>
          Simpan
        </Button>
        <Button
          variant="outline"
          className="w-30 py-5 rounded-full border-slate-400"
          onClick={handleCancel}
        >
          Batal
        </Button>
      </section>
    </>
  );
}
