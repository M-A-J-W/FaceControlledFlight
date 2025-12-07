# FaceControlledFlight

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://github.com/codespaces/new?hide_repo_select=true&ref=main&repo=<repo-id>)


Webcam-gesteuertes Browser-Spiel mit FaceMesh: Steuere durch Kopfbewegungen, weiche Gegnern aus und sammle Items – erstellt mit ChatGPT.

---



Dieses Browser-Spiel nutzt **FaceMesh von TensorFlow.js**, um deine Kopfbewegungen in Echtzeit zu erkennen und deinen Spieler auf dem Bildschirm zu steuern. Weiche Gegnern aus, sammle Items und versuche, deinen Highscore zu schlagen.

Alle Mechaniken, Gegner, Items und die HUD-Anzeige wurden entwickelt, um direkt im Browser zu laufen – keine Installation nötig außer einem lokalen Server oder HTTPS.



---



🤖 Verwendung der KI

FaceMesh erkennt Gesichts-Landmarks (z. B. Nase, Augen) über TensorFlow.js

Kopfbewegungen werden direkt in Spielfeld-Koordinaten umgewandelt

Alle Spielerbewegungen basieren auf den erkannten Koordinaten

💡 Hinweis: Optionales Kalibrieren verbessert die Genauigkeit.



⚙️ Anpassung & Entwicklung

HUD, Gegner-Spawnrate, Spielergröße oder Items lassen sich leicht im script.js anpassen

Smoothing & Sensitivity für Kopfbewegungen können ebenfalls verändert werden

Ideal, um eigenes Gameplay zu erweitern oder neue Features hinzuzufügen



---

✨ Features

- 👤 **Steuerung durch Kopfbewegungen** via Webcam  
- ⚔️ **Gegner & sammelbare Items**  
- 🏆 **Punkte-, Leben- und Highscore-Anzeige**  
- 🎯 **Optionale Kalibrierung** für präzisere Bewegungserkennung  
- ⚡ **Leichtgewichtig**, läuft direkt im Browser  


---

💾 Highscore

Speichert automatisch den Highscore lokal im Browser

Kann leicht für mehrere Spieler oder Levels erweitert werden

---





## Installation / Start:


**Repository klonen oder herunterladen:** 
```bash:
git clone https://github.com/dein-username/webcam-fly-game.git
```

Lokalen Server starten (z. B. Python):
```CMD
cd webcam-fly-game
python -m http.server 8000
```

Browser öffnen und navigiere zu:
```
http://localhost:8000
```

Start drücken, Kamera erlauben, und losspielen!



