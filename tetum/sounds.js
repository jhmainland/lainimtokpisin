// The pronunciation guide, in English and Portuguese. It follows the pronunciation chapter of Williams-van Klinken's course (2015) and section 2 of the short grammar (2002).
// Rows: [letter, English, Portuguese, Tetum example, English meaning, Portuguese meaning]. In the examples, capitals mark the stressed part of a word.
const SOUNDS = {
intro: ["Tetum is easy to read aloud. Each letter nearly always has one sound, and most words are stressed in the same place. There are no recordings yet, because we want them from Timorese speakers.",
 "O tétum lê-se com facilidade. Cada letra tem quase sempre um só som, e a maioria das palavras é acentuada no mesmo lugar. Ainda não há gravações, porque as queremos feitas por timorenses."],
vowels: [
["a","as in father, but shorter","como em «pá», sempre aberto","mana","older sister","irmã mais velha"],
["e","as in get, or closer to the start of day","aberto ou fechado, conforme a pessoa; nunca se engole","feto","woman","mulher"],
["i","as in feet, but shorter","como em «vi»","ida","one","um"],
["o","as in hot, or closer to go with no glide","aberto ou fechado, conforme a pessoa; nunca soa «u»","foho","mountain","montanha"],
["u","as in soup, but shorter","como em «tu»","uma","house","casa"]],
vnote: ["Vowels stay clear even when they are not stressed. English speakers tend to let them fade: say hatene as ha-TE-ne, with a full e at the end, and never as \"ha-ten-uh\".",
 "As vogais mantêm-se claras mesmo quando não são acentuadas. Em Portugal há tendência para as engolir: diz-se ha-TE-ne, com o e final bem pronunciado, e não «h'ten'»."],
stress: [
["The second-last syllable", "A penúltima sílaba", "This is where most words are stressed, whatever their length.", "É aí que cai o acento na maioria das palavras, como em português.", "haKArak, HEmu, NAran", "want, drink, name", "querer, beber, nome"],
["Double letters", "Letras dobradas", "A double vowel at the end of a word is long and carries the stress. It can change the meaning.", "Uma vogal dobrada no fim da palavra é longa e leva o acento. Pode mudar o sentido.", "haREE, HAre", "see, rice in the field", "ver, arroz no campo"],
["Accents", "Acentos", "An accent marks any other stress, mostly in words from Portuguese.", "O acento gráfico marca os outros casos, sobretudo em palavras vindas do português.", "douTÓR, SÁbadu", "doctor, Saturday", "médico, sábado"]],
letters: [
["\u2019","a small catch in the throat, as in the middle of uh-oh. Many people in Dili don't pronounce it","um pequeno corte na garganta, entre as duas vogais. Muita gente em Díli não o pronuncia","la'o","walk","andar"],
["p t k","with no puff of air: closer to spin, stop and skin than to pin, top and kin","como em português","tolu","three","três"],
["-p -t -k","at the end of a word, the mouth closes but nothing is released","no fim da palavra, a boca fecha-se mas o som não se solta","moruk","bitter","amargo"],
["h","always pronounced at the start of a word; between vowels it may be very light","pronuncia-se sempre no início, como em inglês; entre vogais pode ser muito leve","hahán","food","comida"],
["r","a quick tap of the tongue, or a light roll at the start of a word, never the English r","como o r de «caro»; no início pode ser vibrante, com a ponta da língua","rua","two","dois"],
["x","sh, though many people say s","como em «xaile»; muita gente diz s","xá","tea","chá"],
["j","the sound in the middle of measure; many people say z","como em português; muita gente diz z","janela","window","janela"],
["z","as in zero","como em português","zero","zero","zero"],
["s","as in sun. In words from Portuguese, some speakers say sh before a consonant or at the end","como em «sol», também no fim da palavra; quem fala português diz por vezes «ch» em festa","festa","party","festa"],
["ñ","like ny in canyon; many people say a plain n","como nh; muita gente diz n","señór","sir","senhor"],
["ll","like lli in million; many people say a plain l","como lh; muita gente diz l","Jullu","July","julho"],
["-n","at the end of a word it can sound like n or ng, or just make the vowel nasal","no fim da palavra pode soar n, ou simplesmente tornar a vogal nasal","naran","name","nome"],
["v p","many people say b instead, so you will hear serbisu and servisu","muita gente diz b: ouve-se serbisu e servisu","serbisu","work","trabalho"],
["ai ei ui","both vowels are heard, each in turn","ouvem-se as duas vogais, uma de cada vez","lae","no","não"]],
habits: [
["Words get shorter","As palavras encurtam","When a word is said twice or joined to another, the first one often loses its end: loron becomes loro-loron.","Quando uma palavra se repete ou se junta a outra, a primeira perde muitas vezes o fim: loron dá loro-loron.","loro-loron","every day","todos os dias"],
["Words that start with es-","Palavras que começam por es-","In words from Portuguese, the first e is weak or disappears. Eskola can sound like skola.","Tal como em Portugal, o primeiro e é fraco ou desaparece. Eskola pode soar «skola».","eskola","school","escola"],
["Everyone is a little different","Cada um fala à sua maneira","Tetum is a second language for most Timorese, and their first language colours how they speak it. If people understand you, you are saying it well.","O tétum é segunda língua para a maioria dos timorenses, e a primeira língua nota-se na pronúncia. Se te compreendem, estás a falar bem.","Di'ak loos!","Very good!","Muito bem!"]],
spell: [["ha'u","hau","I, me","eu"],["di'ak","diak","good","bom"],["ne'e","nee, ne","this","este"],["ne'ebé","nebee, nebe","where","onde"],["la'ós","laos, laós","not","não"],["bá","baa, ba","go","ir"],["han","haan","eat","comer"],["señór","senhór, senyór","sir","senhor"],["tun","tuun","go down","descer"],["ualu","walu","eight","oito"]],
snote: ["Timor-Leste has an official spelling, which this course uses, but shops, text messages and even textbooks often write differently. The commonest change is to leave out the apostrophe.",
 "Timor-Leste tem uma ortografia oficial, que este curso usa, mas nas lojas, nas mensagens e até nos manuais escreve-se muitas vezes de outra forma. O mais comum é deixar cair o apóstrofo."],
// Where does the stress fall? [syllables, the stressed one counted from 0, English, Portuguese]
where: [[["ha","ka","rak"],1,"want","querer"],[["ha","ree"],1,"see","ver"],[["ha","re"],0,"rice in the field","arroz no campo"],[["na","ran"],0,"name","nome"],[["dou","tór"],1,"doctor","médico"],[["ha","te","ne"],1,"know","saber"],[["Sá","ba","du"],0,"Saturday","sábado"],[["sa","nu","lu"],1,"ten","dez"]]
};
