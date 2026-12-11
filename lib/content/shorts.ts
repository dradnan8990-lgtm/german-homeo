/**
 * Short videos from the clinic's own YouTube channel (@Thehomeopath07).
 * Captions are neutral topic labels written for the site, not the original video titles.
 * Thumbnails are local, compressed copies in /public/images/shorts.
 */
export type Short = { id: string; label: string; labelHi?: string };

export const YT_CHANNEL_SHORTS = 'https://www.youtube.com/@Thehomeopath07/shorts';

export const shorts: Short[] = [
  { id: 'wzfncSPfShE', label: 'Migraine or headache?', labelHi: 'माइग्रेन या सिरदर्द?' },
  { id: 'ISE7rW2nYOs', label: 'Is it migraine?', labelHi: 'माइग्रेन है या नहीं?' },
  { id: '84RdgzMB1Jk', label: 'Acidity vs gas', labelHi: 'एसिडिटी और गैस में अंतर' },
  { id: 'lyFeSnbzodo', label: 'Fatty liver signs', labelHi: 'फैटी लिवर के लक्षण' },
  { id: 'rkmVhZI8Bu8', label: 'Upset stomach after a party', labelHi: 'पार्टी के बाद पेट ख़राब' },
  { id: '8H_52qzt6sQ', label: 'Viral fever', labelHi: 'वायरल बुख़ार' },
  { id: 'jli91SouEYw', label: 'Rheumatoid arthritis', labelHi: 'रूमेटॉइड आर्थराइटिस' },
  { id: 'njukNTU28p8', label: 'Know your cough', labelHi: 'अपनी खाँसी पहचानिये' },
  { id: 'qsXZ8eyhC40', label: 'Child with stomach pain', labelHi: 'बच्चे के पेट में दर्द' },
  { id: 'XOcmfVMxJoI', label: 'Baby crying all night', labelHi: 'बच्चा रात भर रोता है' },
  { id: 'Mew95B6FxFY', label: 'Child gets very angry', labelHi: 'बच्चों को बहुत ग़ुस्सा आना' },
  { id: '2qb2TAeZeww', label: 'Hair fall is a warning', labelHi: 'बाल झड़ना एक चेतावनी' },
  { id: 'bBGt2pWeC2c', label: 'Hair falling in round patches', labelHi: 'गोल पैच में बाल झड़ना' },
  { id: 'hOiB-DQpBcU', label: 'How thyroid problems start', labelHi: 'थायरॉइड कैसे होता है' },
  { id: '6cStr2vlGm8', label: 'Ear discharge & hearing', labelHi: 'कान बहना, सुनाई न देना' },
  { id: 'tj7PUxgeFwc', label: 'Inside our clinic', labelHi: 'हमारा क्लिनिक' },
];
