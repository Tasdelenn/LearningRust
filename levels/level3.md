

### levels/level3.md

```markdown
# Level 3 — Fonksiyonlar ve Kontrol Akışı

## 🎯 Hedef
Fonksiyon tanımlama, if/else, loop, while, for, match

## 📝 Görev
```rust
fn factorial(n: u32) -> u32 {
    let mut i = 1;
    let mut result = 1;
    while i <= n {
        result *= i;
        i += 1;
    }
    result
}

fn main() {
    println!("5! = {}", factorial(5));
}

Kaynaklar

https://doc.rust-lang.org/book/ch03-05-control-flow.html
