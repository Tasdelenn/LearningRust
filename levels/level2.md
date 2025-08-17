

### levels/level2.md

```markdown
# Level 2 — Değişkenler ve Tipler

## 🎯 Hedef
let, mut, temel tipler: i32, f64, bool, char, String

## Açıklama
Değişkenler immutable olarak başlar; `mut` ile değiştirilebilir hale gelir.

## 📝 Görev
```rust
fn main() {
    let x: i32 = 5;
    let mut y = 10;
    println!("x = {}, y = {}", x, y);
    y = 20;
    println!("y changed = {}", y);
}

Kaynaklar

https://doc.rust-lang.org/book/ch03-01-variables-and-mutability.html
