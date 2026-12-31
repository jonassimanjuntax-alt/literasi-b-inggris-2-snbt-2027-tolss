export type SpeechLang = 'en' | 'id';

export interface SpeechSegment {
  label: string;
  text: string;
  lang: SpeechLang;
}

export type NarratorStatus = 'idle' | 'playing' | 'paused';

/**
 * Strip technical marks or decorative symbols so the narrator sounds natural.
 */
export function cleanSpeechText(input: string): string {
  return input
    .replace(/_{2,}/g, ' blank ')
    .replace(/[*_`~#<>]/g, '')
    .replace(/\s*\.\.\.\s*/g, '. ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

function pickBestVoice(voices: SpeechSynthesisVoice[], lang: SpeechLang): SpeechSynthesisVoice | null {
  if (voices.length === 0) return null;

  const preferredTags =
    lang === 'en'
      ? ['en-US', 'en-GB', 'en-AU', 'en']
      : ['id-ID', 'id', 'ms-MY'];

  for (const tag of preferredTags) {
    const exactNatural = voices.find(
      (v) =>
        v.lang.toLowerCase().startsWith(tag.toLowerCase()) &&
        /natural|google|neural|microsoft|samantha|daniel|damayanti|ardi|gadis/i.test(v.name)
    );
    if (exactNatural) return exactNatural;
  }

  for (const tag of preferredTags) {
    const match = voices.find((v) => v.lang.toLowerCase().startsWith(tag.toLowerCase()));
    if (match) return match;
  }

  return null;
}

export interface NarratorCallbacks {
  onStatusChange?: (status: NarratorStatus) => void;
  onSegmentChange?: (label: string | null, lang: SpeechLang | null) => void;
}

class BilingualNarrator {
  private queue: SpeechSegment[] = [];
  private currentIndex = 0;
  private status: NarratorStatus = 'idle';
  private callbacks: NarratorCallbacks = {};
  private sessionToken = 0;

  public setCallbacks(callbacks: NarratorCallbacks) {
    this.callbacks = callbacks;
  }

  public getStatus(): NarratorStatus {
    return this.status;
  }

  public playSegments(segments: SpeechSegment[]) {
    if (!isSpeechSupported()) return;

    this.stop();
    const cleaned = segments
      .map((s) => ({ ...s, text: cleanSpeechText(s.text) }))
      .filter((s) => s.text.length > 0);

    if (cleaned.length === 0) return;

    this.sessionToken += 1;
    const token = this.sessionToken;
    this.queue = cleaned;
    this.currentIndex = 0;
    this.setStatus('playing');
    this.speakCurrent(token);
  }

  public pause() {
    if (!isSpeechSupported() || this.status !== 'playing') return;
    try {
      window.speechSynthesis.pause();
      this.setStatus('paused');
    } catch {
      this.stop();
    }
  }

  public resume() {
    if (!isSpeechSupported() || this.status !== 'paused') return;
    try {
      window.speechSynthesis.resume();
      this.setStatus('playing');
    } catch {
      this.stop();
    }
  }

  public stop() {
    this.sessionToken += 1;
    this.queue = [];
    this.currentIndex = 0;
    if (isSpeechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore safely
      }
    }
    this.setStatus('idle');
    this.callbacks.onSegmentChange?.(null, null);
  }

  private setStatus(status: NarratorStatus) {
    this.status = status;
    this.callbacks.onStatusChange?.(status);
  }

  private speakCurrent(token: number) {
    if (token !== this.sessionToken) return;
    if (this.currentIndex >= this.queue.length) {
      this.setStatus('idle');
      this.callbacks.onSegmentChange?.(null, null);
      return;
    }

    const segment = this.queue[this.currentIndex];
    const utterance = new SpeechSynthesisUtterance(segment.text);
    const voices = window.speechSynthesis.getVoices();
    const chosenVoice = pickBestVoice(voices, segment.lang);

    utterance.lang = chosenVoice?.lang ?? (segment.lang === 'en' ? 'en-US' : 'id-ID');
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }
    utterance.rate = segment.lang === 'en' ? 0.96 : 1.0;
    utterance.pitch = 1.0;

    this.callbacks.onSegmentChange?.(segment.label, segment.lang);

    utterance.onend = () => {
      if (token !== this.sessionToken) return;
      this.currentIndex += 1;
      this.speakCurrent(token);
    };

    utterance.onerror = () => {
      if (token !== this.sessionToken) return;
      this.currentIndex += 1;
      if (this.currentIndex < this.queue.length) {
        this.speakCurrent(token);
      } else {
        this.stop();
      }
    };

    try {
      window.speechSynthesis.speak(utterance);
    } catch {
      this.stop();
    }
  }
}

export const narrator = new BilingualNarrator();
