// Capitolele poveștii lui R3V3R5, în ordine cronologică.
// Un capitol nou se adaugă la finalul listei, în fiecare zi.
window.CAPITOL = [
  {
    data: "26 decembrie 2026",
    ziua: 1,
    titlu: "Semnalul verde",
    paragrafe: [
      "La 21:47, ecranul era negru. Apoi a început ploaia.",
      "Nu ploaie adevărată, ci litere verzi căzând una peste alta, ca în vechiul lui site, cel pe care scria de luni de zile „Site-ul este în construcție”. R3V3R5 îl privea în tăcere. Toată lumea credea că e doar un decor. Doar el știa că în spatele ploii de caractere se ascundea o întrebare la care nu răspunsese niciodată: ce construiesc, de fapt?",
      "A deschis terminalul și a rulat un script vechi, uitat într-un repo prăfuit. Mesajul a apărut literă cu literă, încet, ca și cum cineva l-ar fi tastat din cealaltă parte a ecranului:",
      "> Hello world! We are Anonymous! We are awake! We are everywhere!",
      "R3V3R5 a zâmbit. „Suntem treji”, a șoptit. „Bun. Atunci hai să facem ceva cu asta.”",
      "În noaptea aceea și-a făcut un plan, scris pe prima pagină a unui jurnal nou: 30 de zile de Python, câte o lecție pe zi, de la primul print() până la proiecte adevărate. Apoi Linux, terminalul adevărat, acolo unde un hacker își câștigă numele. Nu pentru a sparge sisteme, ci pentru a le înțelege atât de bine încât să le poată apăra.",
      "Și-a notat regula numărul unu: „Cunoașterea e putere. Puterea fără reguli e doar zgomot.”",
      "Când a închis laptopul, pe ecran a mai pâlpâit o secundă un singur caracter verde, ca un ochi care clipește.",
      "Mâine începea Ziua 2. Și cineva, undeva, deja urmărea semnalul."
    ],
    unealta: {
    "titlu": "integritate.py — amprenta digitală a fișierelor",
    "intro": "În prima noapte, R3V3R5 nu a spart nimic. A construit ceva: o unealtă mică de Linux care îți spune dacă un fișier a fost atins de cineva. Fiecare fișier are o amprentă unică, SHA-256. Schimbi o singură literă, amprenta devine complet alta. Așa își protejează jurnalul — și așa înveți și tu cum gândesc apărătorii sistemelor.",
    "cod": "#!/usr/bin/env python3\n\"\"\"integritate.py — amprenta digitală a fișierelor tale (SHA-256).\n\nO unealtă simplă de Linux, din atelierul lui R3V3R5.\nÎți spune dacă un fișier a fost modificat, comparându-i amprenta\ncu una salvată anterior. Dacă o singură literă se schimbă,\namprenta devine complet alta.\n\nExemple:\n    python3 integritate.py jurnal.txt            # arată amprenta\n    python3 integritate.py --salveaza jurnal.txt # salvează amprenta\n    python3 integritate.py --verifica jurnal.txt # verifică dacă s-a schimbat\n\"\"\"\n\nimport argparse\nimport hashlib\nimport sys\nfrom pathlib import Path\n\n\ndef amprenta(path: Path) -> str:\n    \"\"\"Calculează SHA-256 citind fișierul în bucăți (merge și pe fișiere mari).\"\"\"\n    h = hashlib.sha256()\n    with path.open(\"rb\") as f:\n        for bucata in iter(lambda: f.read(8192), b\"\"):\n            h.update(bucata)\n    return h.hexdigest()\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Amprenta SHA-256 a unui fișier.\")\n    parser.add_argument(\"fisier\", help=\"fișierul de verificat\")\n    grup = parser.add_mutually_exclusive_group()\n    grup.add_argument(\"--salveaza\", action=\"store_true\",\n                      help=\"salvează amprenta în <fisier>.sha256\")\n    grup.add_argument(\"--verifica\", action=\"store_true\",\n                      help=\"compară amprenta cu cea salvată\")\n    args = parser.parse_args()\n\n    path = Path(args.fisier)\n    if not path.is_file():\n        print(f\"Fișierul nu există: {path}\", file=sys.stderr)\n        return 1\n\n    digest = amprenta(path)\n    fisier_amprenta = path.with_suffix(path.suffix + \".sha256\")\n\n    if args.salveaza:\n        fisier_amprenta.write_text(digest + \"\\n\", encoding=\"utf-8\")\n        print(f\"Amprentă salvată în {fisier_amprenta}\")\n        print(digest)\n        return 0\n\n    if args.verifica:\n        if not fisier_amprenta.is_file():\n            print(\"Nu există o amprentă salvată. Rulează mai întâi --salveaza.\",\n                  file=sys.stderr)\n            return 1\n        salvata = fisier_amprenta.read_text(encoding=\"utf-8\").strip()\n        if digest == salvata:\n            print(f\"OK: {path} nu a fost modificat.\")\n            return 0\n        print(f\"ATENȚIE: {path} S-A SCHIMBAT față de amprenta salvată!\")\n        return 2\n\n    print(f\"{digest}  {path}\")\n    return 0\n\n\nif __name__ == \"__main__\":\n    raise SystemExit(main())\n",
    "explicatie": [
        "hashlib.sha256() creează calculatorul de amprentă. E ca o mașină de tocat matematică: bagi fișierul, iese un cod de 64 de caractere, mereu același pentru același conținut.",
        "Fișierul se citește în bucăți de 8192 de octeți (f.read(8192)), nu tot odată. Așa unealta merge la fel de bine pe un fișier de 1 KB sau de 10 GB, fără să umple memoria.",
        "argparse ne dă comenzile din terminal: --salveaza scrie amprenta într-un fișier .sha256, iar --verifica o compară cu cea de acum.",
        "Dacă amprentele coincid, fișierul e neatins. Dacă diferă, cineva sau ceva l-a modificat — unealta strigă ATENȚIE și iese cu codul 2, ca alte scripturi să poată reacționa automat."
    ],
    "folosire": "$ python3 integritate.py --salveaza jurnal.txt\n$ python3 integritate.py --verifica jurnal.txt\nOK: jurnal.txt nu a fost modificat.",
    "lectie": "Un hacker etic începe cu integritatea: înainte să aperi un sistem, trebuie să știi dacă a fost deja atins. Amprentele SHA-256 sunt folosite peste tot — la descărcări de programe, la actualizări Linux, la dovezi digitale. Simplu, eficient, de neînlocuit."
}
  }
];
