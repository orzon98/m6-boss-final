# Misión 6 - Programación web

El jefe final: una aplicación Next.js 16 con App Router que combine Server Components, una ruta dinámica y un Route Handler propio (tu propio mini-API). Integra lo aprendido en todas las misiones anteriores. Elige tu modo: a mano (con la IA de consultora) o con un agente de código (Claude Code, Cursor…). Si usas agente, tu sección «Uso de IA» debe documentar la supervisión —qué instrucciones le diste, dónde se equivocó y cómo lo detectaste—, porque la defensa irá de eso.

Mi app es una página de vías de alpinismo de España para que la gente pueda consultar las vías que hay, ver la previsión del tiempo de cada una y crear vías nuevas.

## Vercel

https://m6-boss-final.vercel.app

## Uso de IA

Dos prompts reales que me ayudaron a entender el funcionamiento de algunas funciones.

- `como hago el formulario, los hago con zod o con las server actions` la ia me dijo que podría hacer un formulario cliente que hace post a mi route handler o una server action
- `como despliego la web en vercel` me ayudo a desplegar la web en vercel


## Autopsia
- Finalmente en el formulario decidi hacer un formulario cliente contra mi API usando el route handler.
- La ia me propuso hacer el formulario con `usestate` pero no me gustó la idea y finalmente lo hice como en la mision4 usando React hook form y zod.

