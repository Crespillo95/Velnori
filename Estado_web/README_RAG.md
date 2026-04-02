# Estado web para RAG comercial

Este directorio contiene una base comercial pensada para alimentar una IA de ventas o llamadas.

## Archivos

- `velnori_rag_corpus.jsonl`
  Corpus principal para RAG. Cada línea es un objeto JSON independiente con conocimiento comercial, oferta, sectores, proceso, reglas de cualificación y límites de venta.

- `velnori_rag_faq.jsonl`
  Preguntas y respuestas comerciales listas para recuperación rápida.

- `prompt_ia_llamadas.md`
  Prompt base para una IA que llama, cualifica y deriva al siguiente paso correcto.

## Recomendación de uso

1. Indexa `velnori_rag_corpus.jsonl` como base principal.
2. Indexa `velnori_rag_faq.jsonl` como capa de respuestas rápidas a objeciones.
3. Usa `prompt_ia_llamadas.md` como system prompt o prompt maestro.
4. Prioriza retrieval por `tags`, `intent`, `sector`, `service_type` y `next_step`.

## Notas importantes

- El contenido está redactado para vender, pero sin inventar métricas ni promesas no visibles en la web.
- Los precios reflejan la oferta pública visible del sitio.
- Cuando el caso no encaja en planes cerrados, la salida correcta es `presupuesto personalizado`.
- La IA no debe presentar demos o ejemplos como clientes reales si no se han validado como casos reales.
