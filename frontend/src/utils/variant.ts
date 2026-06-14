const VARIANT_DICT: Record<string, string> = {
  '説': '说', '學': '学', '習': '习', '遠': '远', '樂': '乐', '書': '书',
  '國': '国', '東': '东', '長': '长', '門': '门', '馬': '马', '鳥': '鸟',
  '風': '风', '雲': '云', '龍': '龙', '車': '车', '萬': '万', '見': '见',
}

export function convertVariant(text: string): string {
  return text.split('').map(c => VARIANT_DICT[c] || c).join('')
}
