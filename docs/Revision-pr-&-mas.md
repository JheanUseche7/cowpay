### Cómo revisar un PR

Pasarse a /main
git switch main

Revisar que no hay cambios
git status

Clonar PR
git fetch origin pull/{x}:head:revision-pr-{x}

Pasarme a revision-pr{x}
git switch revision-pr{x}

_NOTA_: {x} => numero de PR.

Una vez revisada, eliminarla
git swith main
git branch -d revison-pr-{x}

### Cómo hacer un cambio

Revisar cambios
git status

cambiar a main
git switch main

traer cambios
git pull
ó
git pull --ff-only origin main

Crear rama
git switch -c nombre-del-cambio

pasarme a esa rama
git swith nombre-del-cambio

Hacer las correciones y déspues...
git diff

Subilos
git add .
git commit -m "comentarios de los cambios"
git push -u origin nombre-de-la-rama

### ¿Cómo actualizar el fork?

git switch main <br>
git pull --ff-only upstream main <br>
git push origin main <br>

git switch main cambia a la rama main de su computador. <br>
git pull --ff-only upstream main trae la main del equipo a su computador. --ff-only detiene el comando si Git tendría que combinar historiales. <br>
git push origin main sube esa main actualizada a su fork. Después de esto, pueden saltarse el botón Sync fork.
