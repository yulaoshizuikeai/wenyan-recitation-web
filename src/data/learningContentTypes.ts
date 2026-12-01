// 学习辅助内容的公共类型定义

/** 通假字/破读字词义辨析详情 */
export interface TongjiaDetail {
  /** 本字（如 "性"、"凭"） */
  benzi: string;
  /** 该字本身的常用义（如 "生长、生命"） */
  originalMeaning: string;
  /** 在本文语境中的通假义（如 "同‘性’，指天性、资质"） */
  contextMeaning: string;
  /** 原文例句（可选） */
  exampleQuote?: string;
}

/** 难词注音条目 */
export interface PhoneticsEntry {
  /** 难词，如 "芣苢" */
  word: string;
  /** 拼音，如 "fú yǐ" */
  pinyin: string;
  /** 释义，如 "车前草" */
  meaning: string;
  /** 是否为通假字/破读字 */
  isTongjia?: boolean;
  /** 通假词义辨析详情（本字、原义、通假义、例句） */
  tongjiaDetail?: TongjiaDetail;
  /**
   * 可选语境限定（单个或多个包含 word 的短语），
   * 用于 L1 关键词挖空时避免单字通假/破读字误伤全文普通字义。
   * 例如 "女"（通"汝"）仅匹配 "说怿女美" / "匪女之为美"，不误挖 "静女"。
   */
  context?: string | string[];
}

/** 文言常识分类 */
export type ClassicalNoteCategory =
  | "词类活用"
  | "特殊句式"
  | "古今异义"
  | "文化常识";

/** 特定文段的文言常识条目 */
export interface ClassicalNote {
  /** 四大核心分类 */
  category: ClassicalNoteCategory;
  /** 细分标签，如 "意动用法"、"使动用法"、"宾语前置"、"判断句" */
  label: string;
  /** 对应的原文短语或句子（用于段落定位与闪卡精确匹配） */
  quote: string;
  /** 平实白话解析 */
  explanation: string;
}

/** 文章理解内容 */
export interface ArticleUnderstanding {
  /** 整篇大意，2-4 句白话 */
  gist: string;
  /** 逐段串讲，长度与 article.paragraphs 一致 */
  paragraphGists: string[];
  /** 逐段文言常识，长度与 article.paragraphs 一致（无特殊常识的段落为 []） */
  paragraphNotes?: ClassicalNote[][];
}
