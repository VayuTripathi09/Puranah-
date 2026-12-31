-- PURANAH (पुराण) — Seed Data (matches bundled offline-first catalog)

insert into public.scriptures (id, title, sanskrit_title, category, subtitle, description, tradition, accent_color, total_chapters, featured_in_intro, tags) values
  ('bhagavad-gita', 'Bhagavad Gita', 'श्रीमद्भगवद्गीता', 'Gita & Philosophy', 'The Song of the Divine', 'A timeless 700-verse dialogue between Sri Krishna and Arjuna on Kurukshetra illuminating dharma, Karma Yoga, Bhakti, and equanimity.', 'Mahabharata — Bhishma Parva', '#A83216', 18, true, array['Dharma','Karma Yoga','Bhakti']),
  ('shiva-purana', 'Shiva Purana', 'शिवपुराणम्', 'Puranas', 'Tales of Auspiciousness & Consciousness', 'A revered Mahapurana celebrating Shiva as boundless consciousness and compassionate grace.', 'Mahapurana — Shaiva Tradition', '#3E2759', 24, true, array['Shiva','Meditation','Cosmology']),
  ('bhagavata-purana', 'Bhagavata Purana', 'श्रीमद्भागवतपुराणम्', 'Puranas', 'The Ocean of Devotion & Lila', 'Poetic jewel of 18,000 verses illuminating Vishnu’s incarnations and Sri Krishna.', 'Mahapurana — Vaishnava Tradition', '#1D4E89', 12, true, array['Bhakti','Krishna','Prahlada']),
  ('vishnu-purana', 'Vishnu Purana', 'विष्णुपुराणम्', 'Puranas', 'Cosmic Order & Eternal Preservation', 'Dialogue between Sage Parasara and Maitreya covering cosmic cycles and Dharma.', 'Mahapurana — Panchalakshana', '#B88636', 6, true, array['Preservation','Cosmology','Dhruva']),
  ('rigveda', 'Rigveda', 'ऋग्वेदः', 'Vedas', 'Hymns of Dawn, Fire & Cosmic Truth', 'The oldest surviving monument of Vedic literature across 10 Mandalas.', 'Shruti — First Veda', '#F28C28', 10, true, array['Vedic Hymns','Agni','Unity']),
  ('yajurveda', 'Yajurveda', 'यजुर्वेदः', 'Vedas', 'Prayers of Harmony & Living Peace', 'Sacred action and luminous Shanti Mantras.', 'Shruti — Shukla & Krishna', '#0E7C66', 40, true, array['Shanti','Peace','Mindfulness']),
  ('ramayana', 'Ramayana', 'श्रीमद्वाल्मीकिरामायणम्', 'Itihasa', 'The Eternal Epic of Dharma & Devotion', 'Adi Kavi Valmiki’s epic of Sri Rama, Mata Sita, Lakshmana, and Hanuman.', 'Itihasa — 7 Kandas', '#C94524', 7, true, array['Rama','Sita','Hanuman']),
  ('mahabharata', 'Mahabharata', 'महाभारतम्', 'Itihasa', 'The Vast Saga of Human Choices & Wisdom', 'Compiled by Sage Vyasa across 18 Parvas.', 'Itihasa — 18 Parvas', '#8B2635', 18, true, array['Vyasa','Yaksha Prashna','Ethics']),
  ('isha-upanishad', 'Isha Upanishad', 'ईशावास्योपनिषद्', 'Upanishads', 'Living Joyfully Without Possessiveness', 'Eighteen verses revealing sacred presence pervading the cosmos.', 'Principal Upanishad', '#1BA9A0', 1, false, array['Vedanta','Oneness','Peace'])
on conflict (id) do nothing;

insert into public.audio_tracks (id, title, sanskrit_title, category, duration_seconds, storage_path, verification_status, source_attribution, reviewed_by) values
  ('tanpura-drone', 'Sacred Tanpura Drone (C♯)', 'तानपूरा नाद', 'Ambient Drone', 12, 'audio-tracks/tanpura-ambient.wav', 'original-instrumental', 'Original synthesized instrumental audio', 'PURANAH Audio Lab'),
  ('temple-bell', 'Brass Temple Bell (Ghanta)', 'घण्टा नादः', 'Temple Bell', 5, 'audio-tracks/temple-bell.wav', 'original-instrumental', 'Original synthesized harmonic bell', 'PURANAH Audio Lab'),
  ('ganapati-opening-mantra', 'Opening Mantra — Ganapati Invocation', 'ॐ गं गणपतये नमः॥', 'Opening Mantra', 6, null, 'awaiting-reviewed-recording', 'Slot reserved for a licensed, human-reviewed vocal recording', null)
on conflict (id) do nothing;
