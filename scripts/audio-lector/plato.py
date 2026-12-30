#!/usr/bin/env python3
"""Voz del Plato (proyectos/casas-perrunas): Chatterbox latino + voz grave de metal.

    python plato.py            # genera todas las frases
    python plato.py t3 luz     # solo esas
    SEMILLA=9 python plato.py t3   # otra toma, si una salió rara

Necesita lo de requirements.txt y ffmpeg. La clave de cada frase es el nombre
del mp3 que pide index.html; el texto debe coincidir con el que sale en pantalla.
"""
import os
import subprocess
import sys
import tempfile
from pathlib import Path

FRASES = {
    "t0": "¡Oye! Eso es mi cara.",
    "t1": "Ahí no. Ahí tampoco.",
    "t2": "¿Te lavaste las manos? Lo suponía.",
    "t3": "Siglos de magia, para que me piquen con el dedo.",
    "t4": "Otra vez, y te mando a la perrera de Azkaban.",
    "t5": "Las croquetas no se tocan.",
    "t6": "Bueno. Ahí sí. Tantito a la izquierda.",
    "t7": "Ya estuvo. Voy a hablar con tu perro.",
    "luz": "¿Quién apagó la luz?",
    "silencio": "Silencio en la sala.",
    "duda": "Mmm. Huele a las dos.",
    "raro": "Esto no lo había olido nunca.",
    "puertas": "Ya. Abran las puertas.",
}
for h, casa in {"G": "Gryffindor", "H": "Hufflepuff", "R": "Ravenclaw", "S": "Slytherin"}.items():
    FRASES[h] = f"¡{casa}!"
    FRASES["no" + h] = f"{casa} no. Eso sí lo tengo claro."
    FRASES["tam" + h] = f"{casa} tampoco. Ni aunque me rasques la orilla."

SALIDA = Path(__file__).resolve().parents[2] / "proyectos/casas-perrunas/audio"
# Recorta silencios, baja el tono (24 kHz es la salida de Chatterbox) y le pone eco de lata.
RECORTE = "silenceremove=start_periods=1:start_threshold=-42dB,areverse"
EFECTO = (
    f"{RECORTE},{RECORTE},asetrate=24000*0.80,aresample=44100,atempo=1.16,"
    "aecho=0.85:0.6:11|23:0.32|0.2,bass=g=4:f=140,"
    "loudnorm=I=-16:TP=-1.5,aresample=44100"
)


def procesa(wav: Path, clave: str):
    SALIDA.mkdir(exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-af", EFECTO,
                    "-ac", "1", "-b:a", "48k", SALIDA / f"{clave}.mp3"], check=True)


def main():
    import soundfile as sf
    import torch
    from generar_audio import cargar_modelo_latam

    modelo = cargar_modelo_latam("cpu")
    with tempfile.TemporaryDirectory() as tmp:
        for clave in sys.argv[1:] or FRASES:
            torch.manual_seed(int(os.environ.get("SEMILLA", "7")))
            audio = modelo.generate(FRASES[clave], language_id="es", exaggeration=0.75, cfg_weight=0.4)
            wav = Path(tmp) / f"{clave}.wav"
            sf.write(wav, audio.squeeze(0).numpy(), modelo.sr)
            procesa(wav, clave)
            print("listo:", clave, flush=True)


if __name__ == "__main__":
    main()
