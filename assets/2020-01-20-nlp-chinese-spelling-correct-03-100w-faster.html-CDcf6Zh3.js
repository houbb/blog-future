import{_ as n}from"./plugin-vue_export-helper-DlAUqK2U.js";import{c as a,a as i,o as e}from"./app-f9xXiV1Q.js";const l={};function p(t,s){return e(),a("div",null,s[0]||(s[0]=[i(`<h1 id="拼写纠正系列" tabindex="-1"><a class="header-anchor" href="#拼写纠正系列"><span>拼写纠正系列</span></a></h1><p><a href="https://houbb.github.io/2020/01/20/nlp-chinese-spelling-correct-01-intro" target="_blank" rel="noopener noreferrer">NLP 中文拼写检测实现思路</a></p><p><a href="https://houbb.github.io/2020/01/20/nlp-chinese-spelling-correct-02" target="_blank" rel="noopener noreferrer">NLP 中文拼写检测纠正算法整理</a></p><p><a href="https://houbb.github.io/2020/01/20/nlp-chinese-spelling-correct-03-100w-faster" target="_blank" rel="noopener noreferrer">NLP 英文拼写算法，如果提升 100W 倍的性能？</a></p><p><a href="https://houbb.github.io/2020/01/20/nlp-chinese-spelling-correct-paper" target="_blank" rel="noopener noreferrer">NLP 中文拼写检测纠正 Paper</a></p><p><a href="https://houbb.github.io/2020/01/20/nlp-chinese-word-checker-01-intro" target="_blank" rel="noopener noreferrer">java 实现中英文拼写检查和错误纠正？可我只会写 CRUD 啊！</a></p><p><a href="https://houbb.github.io/2020/01/20/nlp-chinese-word-checker-02-1000x" target="_blank" rel="noopener noreferrer">一个提升英文单词拼写检测性能 1000 倍的算法？</a></p><p><a href="https://houbb.github.io/2020/01/20/nlp-chinese-word-checker-03-edit-distance-intro" target="_blank" rel="noopener noreferrer">单词拼写纠正-03-leetcode edit-distance 72.力扣编辑距离</a></p><h1 id="nlp-开源项目" tabindex="-1"><a class="header-anchor" href="#nlp-开源项目"><span>NLP 开源项目</span></a></h1><p><a href="https://github.com/houbb/nlp-hanzi-similar" target="_blank" rel="noopener noreferrer">nlp-hanzi-similar 汉字相似度</a></p><p><a href="https://github.com/houbb/word-checker" target="_blank" rel="noopener noreferrer">word-checker 拼写检测</a></p><p><a href="https://github.com/houbb/pinyin" target="_blank" rel="noopener noreferrer">pinyin 汉字转拼音</a></p><p><a href="https://github.com/houbb/opencc4j" target="_blank" rel="noopener noreferrer">opencc4j 繁简体转换</a></p><p><a href="https://github.com/houbb/sensitive-word" target="_blank" rel="noopener noreferrer">sensitive-word 敏感词</a></p><h1 id="symspell-算法" tabindex="-1"><a class="header-anchor" href="#symspell-算法"><span>SymSpell 算法</span></a></h1><p>拼写更正和模糊搜索：通过对称删除拼写更正算法快 100 万倍</p><p>对称删除拼写校正算法降低了给定 Damerau-Levenshtein 距离的编辑候选生成和字典查找的复杂性。</p><p>它比删除 + 转置 + 替换 + 插入的标准方法快六个数量级，并且与语言无关。</p><p>与其他算法相反，只需要删除，不需要转置 + 替换 + 插入。输入术语的转置 + 替换 + 插入被转换为字典术语的删除。替换和插入很昂贵并且依赖于语言：例如中文有7万个Unicode汉字！</p><p>速度来自廉价的仅删除编辑候选生成和预计算。</p><p>一个平均 5 个字母的单词在最大编辑距离 3 内有大约 300 万个可能的拼写错误，但是 SymSpell 只需要生成 25 个删除来覆盖它们，无论是在预计算还是在查找时。 Magic!</p><h1 id="单字拼写更正" tabindex="-1"><a class="header-anchor" href="#单字拼写更正"><span>单字拼写更正</span></a></h1><p>Lookup 提供了非常快速的单个单词拼写纠正。</p><p>Verbosity 参数允许控制返回结果的数量：</p><p>顶部：找到的最小编辑距离建议中词频最高的顶部建议。</p><p>最近：找到所有编辑距离最小的建议，建议按词频排序。</p><p>全部：maxEditDistance 内的所有建议，建议按编辑距离排序，然后按词频排序。</p><p>最大编辑距离参数控制应将词典中的哪些编辑距离词视为建议。</p><p>所需词频词典既可以直接从文本文件中加载（LoadDictionary），也可以从大型文本语料库中生成（CreateDictionary）。</p><h2 id="应用" tabindex="-1"><a class="header-anchor" href="#应用"><span>应用</span></a></h2><p>拼写更正，</p><p>查询更正（10-15% 的查询包含拼写错误的术语），</p><p>聊天机器人，</p><p>OCR后处理，</p><p>自动校对。</p><p>模糊搜索和近似字符串匹配</p><h1 id="复合感知多词拼写纠正" tabindex="-1"><a class="header-anchor" href="#复合感知多词拼写纠正"><span>复合感知多词拼写纠正</span></a></h1><p>LookupCompound 支持多词输入字符串的复合感知自动拼写校正。</p><ol><li>化合物分裂和分解</li></ol><p>Lookup() 将每个输入字符串假定为单个术语。 LookupCompound 还支持复合拆分/分解三种情况：</p><p>在正确的单词中错误地插入空格导致两个不正确的术语</p><p>错误地省略了两个正确单词之间的空格导致一个错误的组合词</p><p>有/没有拼写错误的多个输入词</p><p>拆分错误、连接错误、替换错误、换位错误、删除错误和插入错误可以混合在同一个词中。</p><ol start="2"><li>自动拼写更正</li></ol><p>大型文档集合使手动更正变得不可行，并且需要无人监督的全自动拼写更正。</p><p>在单个标记的常规拼写纠正中，向用户呈现多个拼写纠正建议。</p><p>对于长多字文本的自动拼写校正，算法本身必须做出有根据的选择。</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>- whereis th elove hehad dated forImuch of thepast who couqdn&#39;tread in sixthgrade and ins pired him</span></span>
<span class="line"><span>+ where is the love he had dated for much of the past who couldn&#39;t read in sixth grade and inspired him  (9 edits)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- in te dhird qarter oflast jear he hadlearned ofca sekretplan</span></span>
<span class="line"><span>+ in the third quarter of last year he had learned of a secret plan  (9 edits)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- the bigjest playrs in te strogsommer film slatew ith plety of funn</span></span>
<span class="line"><span>+ the biggest players in the strong summer film slate with plenty of fun  (9 edits)</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- Can yu readthis messa ge despite thehorible sppelingmsitakes</span></span>
<span class="line"><span>+ can you read this message despite the horrible spelling mistakes  (9 edits)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h1 id="嘈杂文本的分词" tabindex="-1"><a class="header-anchor" href="#嘈杂文本的分词"><span>嘈杂文本的分词</span></a></h1><p>WordSegmentation 通过在适当的位置插入缺失的空格将字符串分成单词。</p><p>拼写错误的单词会得到纠正，并且不会阻止分割。</p><p>允许并考虑现有空间以进行最佳分割。</p><p>SymSpell.WordSegmentation 使用三角矩阵方法而不是传统的动态编程：它使用数组而不是字典进行记忆，循环而不是递归，并逐步优化前缀字符串而不是剩余字符串。</p><p>三角矩阵方法比动态规划方法快。 它具有更低的内存消耗、更好的扩展性（恒定 O(1) 内存消耗与线性 O(n)）并且是 GC 友好的。</p><p>虽然每个长度为 n 的字符串可以分割成 2^n−1 种可能的组合，</p><p>SymSpell.WordSegmentation 有一个线性运行时间 O(n) 来找到最佳组合。</p><p>例子：</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span>- thequickbrownfoxjumpsoverthelazydog</span></span>
<span class="line"><span>+ the quick brown fox jumps over the lazy dog</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- itwasabrightcolddayinaprilandtheclockswerestrikingthirteen</span></span>
<span class="line"><span>+ it was a bright cold day in april and the clocks were striking thirteen</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- itwasthebestoftimesitwastheworstoftimesitwastheageofwisdomitwastheageoffoolishness</span></span>
<span class="line"><span>+ it was the best of times it was the worst of times it was the age of wisdom it was the age of foolishness</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>应用：</p><ul><li><p>用于索引拼写校正、机器翻译、语言理解、情感分析的 CJK 语言的分词</p></li><li><p>标准化英语复合名词以进行搜索和索引（例如，ice box = ice-box = icebox；pig sty = pig-sty = pigsty）</p></li><li><p>如果原始词和拆分词部分都应该被索引，则复合词的分词。</p></li><li><p>更正因打字错误导致的空格缺失。</p></li><li><p>更正转换错误：单词之间的空格可能会丢失，例如删除换行符时。</p></li><li><p>更正 OCR 错误：原始文档或手写文本质量较差可能会导致无法识别所有空格。</p></li><li><p>传输错误的更正：在通过嘈杂的信道传输期间，空间可能会丢失或引入拼写错误。</p></li><li><p>从 URL 地址、域名、#hashtags、表列描述或没有空格的编程变量中提取关键字。</p></li><li><p>对于密码分析，可能需要从密码中提取术语。</p></li><li><p>对于语音识别，如果在口语中无法正确识别单词之间的空格。</p></li><li><p>编程变量的自动 CamelCasing。</p></li><li><p>自然语言处理以外的应用，例如将 DNA 序列分割成单词</p></li></ul><h1 id="usage-symspell-library" tabindex="-1"><a class="header-anchor" href="#usage-symspell-library"><span>Usage SymSpell Library</span></a></h1><div class="language-java line-numbers-mode" data-highlighter="shiki" data-ext="java" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;">//create object</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">int</span><span style="--shiki-light:#E45649;--shiki-dark:#E06C75;"> initialCapacity </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> 82765</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">int</span><span style="--shiki-light:#E45649;--shiki-dark:#E06C75;"> maxEditDistanceDictionary </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> 2</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;"> //maximum edit distance per dictionary precalculation</span></span>
<span class="line"><span style="--shiki-light:#C18401;--shiki-dark:#C678DD;">var</span><span style="--shiki-light:#E45649;--shiki-dark:#E06C75;"> symSpell </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;"> new</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;"> SymSpell</span><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">(initialCapacity</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">,</span><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;"> maxEditDistanceDictionary)</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">      </span></span>
<span class="line"><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;">//load dictionary</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">string baseDirectory </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;"> AppDomain</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">CurrentDomain</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">BaseDirectory</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">string dictionaryPath</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;"> baseDirectory </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">+</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;"> &quot;../../../../SymSpell/frequency_dictionary_en_82_765.txt&quot;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">int</span><span style="--shiki-light:#E45649;--shiki-dark:#E06C75;"> termIndex </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> 0</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;"> //column of the term in the dictionary text file</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">int</span><span style="--shiki-light:#E45649;--shiki-dark:#E06C75;"> countIndex </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> 1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;"> //column of the term frequency in the dictionary text file</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">if</span><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;"> (</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">!</span><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">symSpell</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">LoadDictionary</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(dictionaryPath, termIndex, countIndex)</span><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">)</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">{</span></span>
<span class="line"><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">  Console</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">WriteLine</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">(</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&quot;File not found!&quot;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">);</span></span>
<span class="line"><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;">  //press any key to exit program</span></span>
<span class="line"><span style="--shiki-light:#E45649;--shiki-dark:#E5C07B;">  Console</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">.</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">ReadKey</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">();</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">  return</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">}</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;">//lookup suggestions for single-word input strings</span></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">string inputTerm</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#50A14F;--shiki-dark:#98C379;">&quot;house&quot;</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span></span>
<span class="line"><span style="--shiki-light:#A626A4;--shiki-dark:#C678DD;">int</span><span style="--shiki-light:#E45649;--shiki-dark:#E06C75;"> maxEditDistanceLookup </span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">=</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;"> 1</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">;</span><span style="--shiki-light:#A0A1A7;--shiki-light-font-style:italic;--shiki-dark:#7F848E;--shiki-dark-font-style:italic;"> //max edit distance per lookup (maxEditDistanceLookup 对称删除拼写校正算法通过仅使用删除而不是删除 + 转置 + 替换 + 插入来降低编辑候选生成和字典查找的复杂性。 它快了六个数量级（编辑距离=3）并且与语言无关。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">备注1：在预计算过程中，字典中不同的词可能会导致相同的删除词：</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">delete</span><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">(sun</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">,</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">)</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">==</span><span style="--shiki-light:#4078F2;--shiki-dark:#61AFEF;">delete</span><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">(sin</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">,</span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">1</span><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">)</span><span style="--shiki-light:#383A42;--shiki-dark:#56B6C2;">==</span><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">sn。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">虽然我们只生成一个新的字典条目 (sn)，但在内部我们需要将两个原始术语存储为拼写更正建议 (sun</span><span style="--shiki-light:#383A42;--shiki-dark:#ABB2BF;">,</span><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">sin)</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">备注 </span><span style="--shiki-light:#986801;--shiki-dark:#D19A66;">2</span><span style="--shiki-light:#383A42;--shiki-dark:#E06C75;">：有四种不同的比较对类型：</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>dictionary entry==input entry,<br> delete(dictionary entry,p1)<mark>input entry // 预处理<br> dictionary entry</mark>delete(input entry,p2)<br> delete(dictionary entry,p1)==delete(input entry,p2)</p><div class="language- line-numbers-mode" data-highlighter="shiki" data-ext="" style="--shiki-light:#383A42;--shiki-dark:#abb2bf;--shiki-light-bg:#FAFAFA;--shiki-dark-bg:#282c34;"><pre class="shiki shiki-themes one-light one-dark-pro vp-code"><code><span class="line"><span></span></span>
<span class="line"><span>仅替换和转置需要最后一个比较类型。 </span></span>
<span class="line"><span></span></span>
<span class="line"><span>但是我们需要检查建议的字典术语是否真的是输入术语的替换或相邻转置，以防止更高编辑距离的误报（bank==bnak 和bank==bink，但是bank!=kanb 和bank!= xban 和银行！=baxn）。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>备注 3：我们使用的是搜索引擎索引本身，而不是专用的拼写字典。 </span></span>
<span class="line"><span></span></span>
<span class="line"><span>这有几个好处：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>它是动态更新的。 每个新索引的词，其频率超过某个阈值，也会自动用于拼写校正。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>由于我们无论如何都需要搜索索引，因此拼写更正几乎不需要额外的成本。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>当索引拼写错误的术语时（即未在索引中标记为正确），我们会即时进行拼写更正，并为正确的术语索引页面。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>备注 4：我们以类似的方式实现了查询建议/完成。 </span></span>
<span class="line"><span></span></span>
<span class="line"><span>这是首先防止拼写错误的好方法。 </span></span>
<span class="line"><span></span></span>
<span class="line"><span>每个新索引的单词，其频率超过某个阈值，都被存储为对其所有前缀的建议（如果它们尚不存在，则会在索引中创建）。 </span></span>
<span class="line"><span></span></span>
<span class="line"><span>由于我们提供了即时搜索功能，因此查找建议也几乎不需要额外费用。 多个术语按存储在索引中的结果数排序。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 推理</span></span>
<span class="line"><span></span></span>
<span class="line"><span>SymSpell 算法利用了两个术语之间的编辑距离对称的事实：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>我们可以生成与查询词条编辑距离  4 时近似字符串匹配速度快十亿倍</span></span>
<span class="line"><span></span></span>
<span class="line"><span>但该算法的真正潜力在于编辑距离 &gt; 3 和拼写检查之外。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>许多数量级的更快算法为近似字符串匹配开辟了新的应用领域，并为大数据和实时提供了足够的扩展。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>我们的算法可以在非常大的数据库中与长字符串或特征向量、巨大字母表、大编辑距离、具有许多并发处理和实时要求的快速近似字符串和模式匹配。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 应用领域</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 搜索引擎中的拼写更正，具有许多并行请求</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 大型语料库中的自动拼写校正</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 基因组数据分析，</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 匹配的 DNA 序列</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 浏览器指纹分析</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 实时图像识别（按图像搜索、自动驾驶汽车、医学）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 人脸识别</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 虹膜识别</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 语音识别</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 语音识别</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 特征识别</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 指纹识别</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 签名识别</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 抄袭检测（在音乐中/在文本中）</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 光学字符识别</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 音频指纹</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 欺诈识别</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 地址重复数据删除</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 拼写错误的名字识别</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 基于光谱的化学和生物材料鉴定</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 文件修改</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 垃圾邮件检测</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 相似性搜索，</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 相似度匹配</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 近似字符串匹配，</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 模糊字符串匹配，</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 模糊字符串比较，</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 模糊字符串搜索，</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 模式匹配，</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 数据清洗</span></span>
<span class="line"><span></span></span>
<span class="line"><span>- 还有很多</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 编辑距离度量</span></span>
<span class="line"><span></span></span>
<span class="line"><span>虽然我们将 Damerau-Levenshtein 距离用于其他应用程序的拼写校正，但只需修改相应的函数，就可以轻松地将其与 Levenshtein 距离或类似的其他编辑距离进行交换。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>在我们的算法中，编辑距离计算的速度对整体查找速度的影响很小。 </span></span>
<span class="line"><span></span></span>
<span class="line"><span>这就是为什么我们只使用基本实现而不是更复杂的变体。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 基准</span></span>
<span class="line"><span></span></span>
<span class="line"><span>由于除拼写检查之外的近似字符串匹配的所有应用程序，我们将基准扩展到具有更高编辑距离的查找。 </span></span>
<span class="line"><span></span></span>
<span class="line"><span>这就是对称删除算法真正闪耀并超越其他解决方案的地方。 </span></span>
<span class="line"><span></span></span>
<span class="line"><span>使用以前的拼写检查算法，所需的时间随着编辑距离的增加而激增。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 速度增益</span></span>
<span class="line"><span></span></span>
<span class="line"><span>速度优势随着编辑距离呈指数增长：</span></span>
<span class="line"><span></span></span>
<span class="line"><span>对于编辑距离=1，速度快了 1 个数量级，</span></span>
<span class="line"><span></span></span>
<span class="line"><span>对于编辑距离=2，速度快了 4 个数量级，</span></span>
<span class="line"><span></span></span>
<span class="line"><span>对于编辑距离=3，它的速度提高了 6 个数量级。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>对于编辑距离=4，速度快了 8 个数量级。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>## 计算复杂度</span></span>
<span class="line"><span></span></span>
<span class="line"><span>我们的算法是恒定时间（O(1) 时间），即独立于字典大小（但取决于平均术语长度和最大编辑距离），因为我们的索引基于哈希表，其平均搜索时间复杂度为 O(1)。</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 拓展阅读</span></span>
<span class="line"><span></span></span>
<span class="line"><span>https://github.com/MighTguY/customized-symspell (Version 6.6)</span></span>
<span class="line"><span>https://github.com/rxp90/jsymspell (Version 6.6)</span></span>
<span class="line"><span>https://github.com/Lundez/JavaSymSpell (Version 6.4)</span></span>
<span class="line"><span>https://github.com/rxp90/jsymspell</span></span>
<span class="line"><span>https://github.com/gpranav88/symspell</span></span>
<span class="line"><span>https://github.com/searchhub/preDict</span></span>
<span class="line"><span>https://github.com/jpsingarayar/SpellBlaze</span></span>
<span class="line"><span></span></span>
<span class="line"><span></span></span>
<span class="line"><span># 中文拼写检测</span></span>
<span class="line"><span></span></span>
<span class="line"><span>https://github.com/wolfgarbe/SymSpell</span></span>
<span class="line"><span></span></span>
<span class="line"><span>http://norvig.com/spell-correct.html</span></span>
<span class="line"><span></span></span>
<span class="line"><span>https://github.com/jpsingarayar/SpellBlaze</span></span>
<span class="line"><span></span></span>
<span class="line"><span># 参考资料</span></span>
<span class="line"><span></span></span>
<span class="line"><span>https://wolfgarbe.medium.com/1000x-faster-spelling-correction-algorithm-2012-8701fcd87a5f</span></span>
<span class="line"><span></span></span>
<span class="line"><span>[Fast approximate string matching with large edit distances in Big Data (2015)](https://wolfgarbe.medium.com/fast-approximate-string-matching-with-large-edit-distances-in-big-data-2015-9174a0968c0b)</span></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,65)]))}const c=n(l,[["render",p]]),h=JSON.parse('{"path":"/posts/NLP/2020-01-20-nlp-chinese-spelling-correct-03-100w-faster.html","title":"NLP 英文拼写算法，如果提升 100W 倍的性能？","lang":"zh-CN","frontmatter":{"title":"NLP 英文拼写算法，如果提升 100W 倍的性能？","date":"2020-01-20T00:00:00.000Z","categories":["NLP"],"tags":["chinese","nlp","algorithm","sh"],"published":true,"description":"拼写纠正系列 NLP 中文拼写检测实现思路 NLP 中文拼写检测纠正算法整理 NLP 英文拼写算法，如果提升 100W 倍的性能？ NLP 中文拼写检测纠正 Paper java 实现中英文拼写检查和错误纠正？可我只会写 CRUD 啊！ 一个提升英文单词拼写检测性能 1000 倍的算法？ 单词拼写纠正-03-leetcode edit-distance...","head":[["meta",{"property":"og:url","content":"https://houbb.github.io/blog-future/posts/NLP/2020-01-20-nlp-chinese-spelling-correct-03-100w-faster.html"}],["meta",{"property":"og:site_name","content":"老马啸西风"}],["meta",{"property":"og:title","content":"NLP 英文拼写算法，如果提升 100W 倍的性能？"}],["meta",{"property":"og:description","content":"拼写纠正系列 NLP 中文拼写检测实现思路 NLP 中文拼写检测纠正算法整理 NLP 英文拼写算法，如果提升 100W 倍的性能？ NLP 中文拼写检测纠正 Paper java 实现中英文拼写检查和错误纠正？可我只会写 CRUD 啊！ 一个提升英文单词拼写检测性能 1000 倍的算法？ 单词拼写纠正-03-leetcode edit-distance..."}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:locale","content":"zh-CN"}],["meta",{"property":"og:updated_time","content":"2025-08-22T03:52:21.000Z"}],["meta",{"property":"article:tag","content":"chinese"}],["meta",{"property":"article:tag","content":"nlp"}],["meta",{"property":"article:tag","content":"algorithm"}],["meta",{"property":"article:tag","content":"sh"}],["meta",{"property":"article:published_time","content":"2020-01-20T00:00:00.000Z"}],["meta",{"property":"article:modified_time","content":"2025-08-22T03:52:21.000Z"}],["script",{"type":"application/ld+json"},"{\\"@context\\":\\"https://schema.org\\",\\"@type\\":\\"Article\\",\\"headline\\":\\"NLP 英文拼写算法，如果提升 100W 倍的性能？\\",\\"image\\":[\\"\\"],\\"datePublished\\":\\"2020-01-20T00:00:00.000Z\\",\\"dateModified\\":\\"2025-08-22T03:52:21.000Z\\",\\"author\\":[{\\"@type\\":\\"Person\\",\\"name\\":\\"老马啸西风\\",\\"url\\":\\"https://houbb.github.io\\"}]}"]]},"git":{"createdTime":1755834741000,"updatedTime":1755834741000,"contributors":[{"name":"binbin.hou","username":"","email":"binbin.hou@huifu.com","commits":1}]},"readingTime":{"minutes":19.18,"words":5754},"filePathRelative":"posts/NLP/2020-01-20-nlp-chinese-spelling-correct-03-100w-faster.md","localizedDate":"2020年1月20日","excerpt":"\\n<p><a href=\\"https://houbb.github.io/2020/01/20/nlp-chinese-spelling-correct-01-intro\\" target=\\"_blank\\" rel=\\"noopener noreferrer\\">NLP 中文拼写检测实现思路</a></p>\\n<p><a href=\\"https://houbb.github.io/2020/01/20/nlp-chinese-spelling-correct-02\\" target=\\"_blank\\" rel=\\"noopener noreferrer\\">NLP 中文拼写检测纠正算法整理</a></p>\\n<p><a href=\\"https://houbb.github.io/2020/01/20/nlp-chinese-spelling-correct-03-100w-faster\\" target=\\"_blank\\" rel=\\"noopener noreferrer\\">NLP 英文拼写算法，如果提升 100W 倍的性能？</a></p>","autoDesc":true}');export{c as comp,h as data};
