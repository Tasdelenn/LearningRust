# Level 1 — Rust'a Giriş

## 🎯 Hedef
Rust kurulumunu yapmak ve `cargo` ile ilk projenizi oluşturmak.

## Açıklama (kısa)
Rust, bellek güvenliğine odaklanan, sistem programlama dili. `rustup` ile yönetilir.

## 🔧 Kurulum (Fedora Silverblue özel not)
- Silverblue kullanıyorsan `toolbox` içinde çalış; toolbox yoksa `podman`/`toolbox` kur.
- Toolbox içinde:
  ```bash
  toolbox enter
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
  source $HOME/.cargo/env
  rustup default stable
  
    📝 Görev 1

// Görev: "Merhaba Rust" yazdır
fn main() {
    println!("Merhaba Rust!");
}

    📝 Görev 2

cargo new hello_rust oluştur.

cargo run ile çalıştır.

Kaynaklar

https://www.rust-lang.org/tools/install

https://doc.rust-lang.org/book/
  
