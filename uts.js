// Kelas induk (Parent Class)
class Cuti {
  constructor(nama, sisaCuti) {
    this.nama = nama;
    this.sisaCuti = sisaCuti;
  }

  ajukanCuti(jumlahHari) {
    if (jumlahHari <= this.sisaCuti) {
      this.sisaCuti -= jumlahHari;
      console.log(`Cuti disetujui untuk ${this.nama} selama ${jumlahHari} hari.`);
      console.log(`Sisa cuti sekarang: ${this.sisaCuti} hari\n`);
    } else {
      console.log(`Kuota anda tidak cukup untuk mengajukan cuti ini (${this.nama}).\n`);
    }
  }
}

// Kelas turunan (Subclass) untuk masing-masing jenis cuti
class CutiTahunan extends Cuti {
  constructor(nama) {
    super(nama, 12); // max 12 hari
  }

  infoCuti() {
    console.log(`Cuti Tahunan - ${this.nama}, sisa ${this.sisaCuti} hari`);
  }
}

class CutiSakit extends Cuti {
  constructor(nama) {
    super(nama, 2); // max 2 hari
  }

  infoCuti() {
    console.log(`Cuti Sakit - ${this.nama}, sisa ${this.sisaCuti} hari`);
  }
}

class CutiMelahirkan extends Cuti {
  constructor(nama) {
    super(nama, 90); // max 90 hari
  }

  infoCuti() {
    console.log(`Cuti Melahirkan - ${this.nama}, sisa ${this.sisaCuti} hari`);
  }
}

// ========== UJI COBA ==========
const tahunan = new CutiTahunan("dhito");
const sakit = new CutiSakit("agus");
const melahirkan = new CutiMelahirkan("luna");

tahunan.infoCuti();
tahunan.ajukanCuti(5);
tahunan.ajukanCuti(10); // akan ditolak

sakit.infoCuti();
sakit.ajukanCuti(1);
sakit.ajukanCuti(2); // akan ditolak

melahirkan.infoCuti();
melahirkan.ajukanCuti(85);
melahirkan.ajukanCuti(10); // akan ditolak