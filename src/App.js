
import React, { useState } from "react";

export default function App() {
  const [madrasah, setMadrasah] = useState("");
  const [guru, setGuru] = useState("");
  const [tahun, setTahun] = useState("");
  const [mapel, setMapel] = useState("");
  const [kelas, setKelas] = useState("");
  const [materi, setMateri] = useState("");
  const [jumlahTP, setJumlahTP] = useState("");
  const [jp, setJp] = useState("");
  const [tabel, setTabel] = useState([]);

  const generateTabel = () => {
    const tp = parseInt(jumlahTP) || 0;
    const data = [];
    for (let i = 1; i <= tp; i++) {
      data.push({
        no: i,
        semester: i <= tp / 2 ? "1" : "2",
        minggu: i,
        materi: materi + " (TP " + i + ")",
        jp: jp,
        menit: jp * 35
      });
    }
    setTabel(data);
  };

  const downloadCSV = () => {
    let csv = `MADRASAH: ${madrasah}\nGURU: ${guru}\nTAHUN: ${tahun}\n\n`;
    csv += "No,Semester,Minggu,Materi,JP,Menit\n";
    tabel.forEach(row => {
      csv += `${row.no},${row.semester},${row.minggu},${row.materi},${row.jp},${row.menit}\n`;
    });
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "PROTA_PROMES.csv";
    a.click();
  };

  const downloadWord = () => {
    let content = `PROTA & PROMES\nMadrasah: ${madrasah}\nGuru: ${guru}\nTahun: ${tahun}\n\n`;
    tabel.forEach(row => {
      content += `${row.no}. ${row.materi} | Semester ${row.semester} | JP ${row.jp}\n`;
    });
    const blob = new Blob([content], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "PROTA_PROMES.doc";
    a.click();
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>Aplikasi PROTA & PROMES Guru</h2>

      <input placeholder="Madrasah" onChange={e => setMadrasah(e.target.value)} /><br/>
      <input placeholder="Guru" onChange={e => setGuru(e.target.value)} /><br/>
      <input placeholder="Tahun" onChange={e => setTahun(e.target.value)} /><br/>
      <input placeholder="Mapel" onChange={e => setMapel(e.target.value)} /><br/>
      <input placeholder="Kelas" onChange={e => setKelas(e.target.value)} /><br/>
      <input placeholder="Materi" onChange={e => setMateri(e.target.value)} /><br/>
      <input placeholder="Jumlah TP" onChange={e => setJumlahTP(e.target.value)} /><br/>
      <input placeholder="JP per TP" onChange={e => setJp(e.target.value)} /><br/><br/>

      <button onClick={generateTabel}>Generate</button>
      <button onClick={downloadCSV}>Download Excel</button>
      <button onClick={downloadWord}>Download Word</button>

      <table border="1" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>No</th><th>Semester</th><th>Minggu</th><th>Materi</th><th>JP</th><th>Menit</th>
          </tr>
        </thead>
        <tbody>
          {tabel.map((row, i) => (
            <tr key={i}>
              <td>{row.no}</td>
              <td>{row.semester}</td>
              <td>{row.minggu}</td>
              <td>{row.materi}</td>
              <td>{row.jp}</td>
              <td>{row.menit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
