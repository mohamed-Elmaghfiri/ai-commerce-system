from transformers import pipeline

# load once when server starts
_analyzer = None

def get_analyzer():
    global _analyzer
    if _analyzer is None:
        _analyzer = pipeline(
            'sentiment-analysis',
            model='distilbert-base-uncased-finetuned-sst-2-english'
        )
    return _analyzer


def analyze_sentiment(text: str) -> str:
    try:
        analyzer = get_analyzer()
        result = analyzer(text[:512])[0]  # max 512 chars
        label = result['label'].lower()
        score = result['score']

        print(result)

        if label == 'positive' and score >= 0.6:
            return 'positive'
        elif label == 'negative' and score >= 0.6:
            return 'negative'
        else:
            return 'neutral'

    except Exception:
        return 'neutral'