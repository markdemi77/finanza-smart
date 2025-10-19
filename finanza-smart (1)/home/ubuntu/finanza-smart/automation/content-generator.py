#!/usr/bin/env python3
"""
Content Generator per Finanza Smart
Genera automaticamente articoli di qualità sulla finanza personale
utilizzando OpenAI GPT-4
"""

import os
import json
import time
from datetime import datetime
from openai import OpenAI

# Configurazione
client = OpenAI()  # API key già configurata nelle variabili d'ambiente

# Nicchie e parole chiave ad alto CPC per finanza personale
KEYWORDS = {
    "investimenti": [
        "come iniziare a investire",
        "investimenti per principianti",
        "migliori ETF 2025",
        "investire in borsa",
        "portafoglio diversificato",
        "investimenti a lungo termine",
        "fondi comuni vs ETF",
        "investimenti sicuri",
        "come investire 1000 euro",
        "strategie di investimento"
    ],
    "risparmio": [
        "come risparmiare soldi",
        "metodi di risparmio efficaci",
        "risparmio automatico",
        "budget familiare",
        "risparmiare per casa",
        "fondo emergenza",
        "app per risparmiare",
        "sfida risparmio",
        "risparmiare senza rinunce",
        "piano di risparmio"
    ],
    "criptovalute": [
        "investire in Bitcoin",
        "criptovalute per principianti",
        "come comprare crypto",
        "wallet criptovalute",
        "blockchain spiegata",
        "Ethereum vs Bitcoin",
        "DeFi guida",
        "NFT investimento",
        "mining criptovalute",
        "tasse su crypto"
    ],
    "finanza_personale": [
        "educazione finanziaria",
        "gestione finanze personali",
        "libertà finanziaria",
        "pianificazione finanziaria",
        "debiti come gestirli",
        "migliorare credito",
        "assicurazioni necessarie",
        "pensione integrativa",
        "investimenti pensione",
        "consulente finanziario"
    ]
}

def generate_article(keyword, category):
    """
    Genera un articolo completo basato su una parola chiave
    """
    
    prompt = f"""Scrivi un articolo completo e approfondito in italiano per un blog di finanza personale.

PAROLA CHIAVE: {keyword}
CATEGORIA: {category}

REQUISITI:
- Lunghezza: 1200-1500 parole
- Tono: Professionale ma accessibile
- Target: Italiani interessati a finanza personale
- SEO: Ottimizzato per la parola chiave
- Struttura: Introduzione, 5-7 sezioni con sottotitoli, conclusione
- Includi esempi pratici e consigli attuabili
- Usa elenchi puntati dove appropriato
- Aggiungi una FAQ con 3-5 domande comuni

FORMATO OUTPUT (JSON):
{{
    "title": "Titolo accattivante e ottimizzato SEO (max 60 caratteri)",
    "meta_description": "Meta description coinvolgente (max 160 caratteri)",
    "excerpt": "Breve estratto dell'articolo (2-3 frasi)",
    "content": "Contenuto completo in formato Markdown",
    "read_time": "Tempo di lettura stimato in minuti",
    "tags": ["tag1", "tag2", "tag3"],
    "category": "{category}"
}}

Genera l'articolo ora in formato JSON valido."""

    try:
        response = client.chat.completions.create(
            model="gpt-4.1-mini",
            messages=[
                {"role": "system", "content": "Sei un esperto di finanza personale che scrive articoli educativi di alta qualità per un pubblico italiano."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=4000
        )
        
        content = response.choices[0].message.content
        
        # Estrai JSON dal contenuto
        if "```json" in content:
            content = content.split("```json")[1].split("```")[0].strip()
        elif "```" in content:
            content = content.split("```")[1].split("```")[0].strip()
        
        article_data = json.loads(content)
        
        return article_data
        
    except Exception as e:
        print(f"Errore nella generazione dell'articolo: {e}")
        return None

def save_article(article_data, output_dir="content/articles"):
    """
    Salva l'articolo generato come file Markdown
    """
    
    if not article_data:
        return None
    
    # Crea directory se non esiste
    os.makedirs(output_dir, exist_ok=True)
    
    # Genera nome file da titolo
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"{timestamp}_{article_data['title'][:50].lower().replace(' ', '_').replace(':', '').replace('?', '')}.md"
    filepath = os.path.join(output_dir, filename)
    
    # Crea contenuto Markdown con frontmatter
    markdown_content = f"""---
title: {article_data['title']}
description: {article_data['meta_description']}
category: {article_data['category']}
tags: {', '.join(article_data['tags'])}
read_time: {article_data['read_time']}
date: {datetime.now().strftime("%Y-%m-%d")}
excerpt: {article_data['excerpt']}
---

{article_data['content']}
"""
    
    # Salva file
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(markdown_content)
    
    print(f"✅ Articolo salvato: {filepath}")
    return filepath

def generate_content_batch(num_articles=5):
    """
    Genera un batch di articoli
    """
    
    print(f"🚀 Avvio generazione di {num_articles} articoli...\n")
    
    articles_generated = []
    
    # Seleziona parole chiave casuali da diverse categorie
    import random
    
    for i in range(num_articles):
        # Seleziona categoria casuale
        category = random.choice(list(KEYWORDS.keys()))
        # Seleziona keyword casuale dalla categoria
        keyword = random.choice(KEYWORDS[category])
        
        print(f"📝 Generazione articolo {i+1}/{num_articles}")
        print(f"   Categoria: {category}")
        print(f"   Keyword: {keyword}")
        
        # Genera articolo
        article = generate_article(keyword, category)
        
        if article:
            # Salva articolo
            filepath = save_article(article)
            if filepath:
                articles_generated.append({
                    "filepath": filepath,
                    "title": article['title'],
                    "category": category,
                    "keyword": keyword
                })
        
        # Pausa tra richieste per evitare rate limiting
        if i < num_articles - 1:
            print("   ⏳ Pausa 3 secondi...\n")
            time.sleep(3)
    
    print(f"\n✅ Generazione completata! {len(articles_generated)} articoli creati.")
    
    # Salva report
    report = {
        "timestamp": datetime.now().isoformat(),
        "articles_generated": len(articles_generated),
        "articles": articles_generated
    }
    
    with open("content/generation_report.json", 'w', encoding='utf-8') as f:
        json.dump(report, f, indent=2, ensure_ascii=False)
    
    print(f"📊 Report salvato in: content/generation_report.json")
    
    return articles_generated

def main():
    """
    Funzione principale
    """
    
    print("=" * 60)
    print("  FINANZA SMART - CONTENT GENERATOR")
    print("=" * 60)
    print()
    
    # Verifica API key
    if not os.getenv("OPENAI_API_KEY"):
        print("❌ Errore: OPENAI_API_KEY non configurata")
        print("   Configura la variabile d'ambiente prima di continuare")
        return
    
    # Genera batch di articoli
    num_articles = int(input("Quanti articoli vuoi generare? (default: 5): ") or "5")
    
    articles = generate_content_batch(num_articles)
    
    print("\n" + "=" * 60)
    print(f"  COMPLETATO - {len(articles)} articoli generati")
    print("=" * 60)

if __name__ == "__main__":
    main()
