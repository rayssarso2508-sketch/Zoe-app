
/* CATEGORIAS DA ZOE */

const categorias = {
  saude: {
    nome: "Saúde feminina",
    descricao: "Conhecimento e informação sobre saúde feminina.",
    assuntos: [
      "O que é essencial para mulheres",
      "O que é preciso para manter uma boa saúde",
      "O que é necessário para uma boa estética"
    ]
  },

  pele: {
    nome: "Pele e skincare",
    descricao: "Informação e cuidados para a pele.",
    assuntos: [
      "Produtos",
      "Skincare sem produtos",
      "Melhores alimentos pra pele"
    ]
  },

  cabelo: {
    nome: "Cabelo",
    descricao: "Conheça os cuidados para cada tipo de cabelo.",
    assuntos: ["Liso", "Ondulado", "Cacheado", "Crespo"]
  },

  mental: {
    nome: "Bem-estar mental",
    descricao: "Reflexões sobre pensamentos e relações.",
    assuntos: [
      "Mentalidade feminina",
      "Visão de corpo",
      "Amizades",
      "Namoros"
    ]
  },

  corpo: {
    nome: "Corpo",
    descricao: "Informação, saúde e autocuidado.",
    assuntos: [
      "Cuidados específicos",
      "Emagrecer",
      "Engordar",
      "Alimentação",
      "Treinos"
    ]
  },

  mundo: {
    nome: "Mundo feminino",
    descricao: "História, sociedade e valorização feminina.",
    assuntos: [
      "Lendas femininas",
      "Feminismo",
      "Femismo",
      "Matrimônio",
      "Patriarcado estrutural",
      "Valorização feminina"
    ]
  }
};


/*
const conteudos = {


// SAÚDE FEMININA


"saude-0": {

titulo: "O que é essencial para mulheres",

texto: `Priorizar o autocuidado, incluindo tempo de sono, lazer e gerenciamento do estresse.


Estresse e ansiedade são fatores extremamente prejudiciais ao corpo, ainda mais o feminino, que passa pelo período menstrual.


Durante a TPM, o corpo passa por inúmeras mudanças e é o período em que você precisa saber controlar as emoções, mesmo que seja difícil. O estresse causa manchas corporais, queda de cabelo e insônia, por isso, é necessário se distrair: veja um filme que goste, combine de sair com o namorado ou amigas, ouça músicas e, principalmente, cuide de si.`,

imagem: "https://images.pexels.com/photos/4980311/pexels-photo-4980311.jpeg"

},


"saude-1": {

titulo: "O que é preciso para manter uma boa saúde?",

texto: `Para ter uma boa saúde, é preciso ter o que chamamos de qualidade de vida.


Qualidade de vida é um estado de bem-estar que envolve aspectos físicos, emocionais, sociais, mentais e ambientais.


Não adianta de nada você focar na estética e não cuidar do emocional, e vice-versa.


O ambiente que você frequenta também pode ser prejudicial. Locais que te deixam irritada, cansada ou te fazem mudar sua personalidade para se encaixar estragam sua mentalidade e, automaticamente, seu físico.


Ambas as coisas estão interligadas, e é importante aprender a cuidar disso com: rotinas de sono, diminuição do estresse, personalidade forte e boa escolha de amizades.

`,


imagem: "https://images.pexels.com/photos/7247398/pexels-photo-7247398.jpeg"  



},


"saude-2": {

titulo: "O que é necessário para uma boa estética?",

texto: `Para uma boa estética, é necessário saber que seu corpo é diferente do da fulana. Nenhum corpo é idêntico, cada garota tem o seu específico e cuidados próprios.

É necessário ter cuidados com pele, alimentação e estilo.


Talvez você ainda não conheça seu estilo ideal, mas isso é questão de tempo.


Lembre-se: não é necessário você se encaixar em um padrão. Não há problema algum se você se identifica como clean girl, alternativa ou padrão, é seu estilo, sua vida. Vista-se e cuide-se do jeito que seja melhor para a sua saúde mental e física.


Nenhum estilo é melhor ou pior que o outro, talvez algum só não combine com o que você gosta mas, isso jão significa que não é bonito. Saiba escolher o seu estilo com a sua visão de mundo.


Maquiagem e cabelo também entram neste tópico. Não existe um estilo de maquiagem ou um estilo de cabelo. Basta escolher o que você gosta e se identifica, aos poucos, teste roupas novas, maquiagens e cabelos, não tenha medo de ser julgada, é sua vida, são suas escolhas.`,

imagem: "https://images.pexels.com/photos/6924341/pexels-photo-6924341.jpeg"

},


// PELE E SKINCARE


"pele-0": {

titulo: "Produtos",

texto: `Há diferentes produtos de skin care, cada um com uma finalidade diferente.


CeraVe - Um sabonete ideal para remoção de manchas na pele. Melhor escolha para quem quer um produto de bom custo e funcional.


Ebla - É um dos melhores kits de skin care da atualidade, ou o melhor. Ele junta produtos químicos e cremes, testado e 100% seguro, recomendado e traz resultados rápidos, de 1 a 3 meses. Perfeito para remoção de acne, espinhas ou manchas.


La Roche-Posay Effaclar - Um gel de limpeza perfeito para quem tem pele oleosa e com acne. Ele limpa sem ressecar, controla a oleosidade durante o dia e ajuda a diminuir as espinhas com o uso contínuo.


Neutrogena Hydro Boost - Um hidratante leve, com ácido hialurônico, ideal para todos os tipos de pele. Ele deixa a pele macia e hidratada sem deixar pegajosa, perfeito para usar antes da maquiagem.


Nivea Soft - Um creme baratinho e muito bom para o dia a dia. Hidrata bem a pele do rosto e do corpo, deixa a pele macia e é ótimo para quem está começando no skin care e não quer gastar muito.`,

imagem: "https://images.pexels.com/photos/34946662/pexels-photo-34946662.jpeg"

},


"pele-1": {

titulo: "Skincare sem produtos",

texto: `Skin care sem produtos é basicamente se cuidar.


Água - É necessário tomar cerca de dois litros de água por dia. Após pegar o costume, você vai ver como seu ânimo, sua disposição e sua pele vão melhorar.


Protetor solar - Um produto de fácil acesso, de qualquer marca. Passá-lo todo dia de manhã faz uma baita diferença, pois ele age criando uma barreira na pele contra os raios UV do sol. Isso previne manchas, queimaduras, envelhecimento precoce e ajuda a manter a pele mais uniforme e saudável.


Banho de rosto com gelo - Ao acordar, teste colocar em uma bacia água gelada e cubos de gelo, mergulhe o rosto aos poucos e vá repetindo o processo durante os dias. Isso ajuda a remover impurezas, diminuir o inchaço e relaxar o rosto. Mas cuidado: não deixe o rosto muito tempo na água gelada e evite se sua pele for muito sensível.


Maquiagem - Reduza o uso de maquiagem e, principalmente, nunca durma de maquiagem. Ela não é extremamente prejudicial se for usada com moderação e removida corretamente, mas o uso em excesso e sem limpar a pele pode entupir os poros, causar espinhas e deixar a pele mais oleosa. Sempre retire tudo com demaquilante e lave o rosto antes de dormir.


Dormir - Dormir no tempo correto e relaxada melhora as olheiras e os problemas de manchas, pois é durante o sono que a pele se recupera.`,

imagem: "https://images.pexels.com/photos/8547628/pexels-photo-8547628.jpeg"

},


"pele-2": {

titulo: "Melhores alimentos pra pele",

texto: `Melhores alimentos para a pele, sobretudo a feminina, são aqueles que cuidam de dentro para fora.


Água continua sendo a base de tudo, ela ajuda a manter a pele hidratada, limpa e com mais viço.


Frutas vermelhas, como morango, amora e mirtilo, são ricas em antioxidantes e ajudam a combater as manchas e o envelhecimento da pele.


Cenoura e abóbora são ricas em vitamina A, que ajuda na renovação da pele e deixa o rosto mais uniforme e saudável.


Peixes como salmão e sardinha têm ômega 3, que diminui a inflamação da pele, ajuda a controlar a acne e deixa a pele mais macia.


Verduras verde-escuras, como espinafre e couve, são cheias de ferro e vitaminas que ajudam na circulação, melhoram o aspecto da pele e ajudam muito durante a TPM, quando o corpo fica mais cansado.


Frutas cítricas, como laranja, limão e acerola, são ricas em vitamina C, que ajuda na produção de colágeno, clareia manchas e deixa a pele mais firme.


Castanhas, nozes e sementes de chia e linhaça também são ótimas, pois têm gorduras boas que hidratam a pele de dentro para fora e ajudam no equilíbrio hormonal.


Evitar excesso de açúcar, fritura e refrigerante também faz muita diferença, pois esses alimentos aumentam a oleosidade, pioram a acne e deixam a pele mais opaca.


Não é sobre fazer dieta perfeita, é sobre incluir aos poucos alimentos que realmente cuidam da sua pele e do seu corpo.`,

imagem: "https://images.pexels.com/photos/30830502/pexels-photo-30830502.jpeg"

},


// CABELO


"cabelo-0": {

titulo: "Cabelo liso",

texto: `Para o cabelo liso, é necessário ter cuidados específicos.


Se for natural, zele por alimentos com zinco, como castanha-do-pará, carne vermelha, feijão, lentilha, grão-de-bico e sementes de abóbora, que ajudam a fortalecer o fio e diminuem o frizz, que é muito comum em cabelos lisos.


Se for de progressiva ou houver alguma química, zele pelos alimentos também e tente evitar a exposição alta ao calor. Sempre que usar secador, chapinha ou até mesmo ao sair no sol quente, passe um protetor térmico e, após a exposição, hidrate com óleo ou sérum.


Assim o cabelo fica mais alinhado, com menos frizz e com uma aparência mais saudável, sem perder o movimento natural.`,

imagem: "https://images.pexels.com/photos/113042/pexels-photo-113042.jpeg"

},


"cabelo-1": {

titulo: "Cabelo ondulado",

texto: `O cabelo ondulado tem vários ancestrais, os povos do Mediterrâneo, por exemplo. Italianos, gregos, espanhóis, portugueses e árabes são alguns dos grupos que mais tinham esse cabelo em alta.


E para cuidar dessas ondas, eles usam vários métodos, alguns eram: fitagem, dedoliss, amassar com as mãos e secar com difusor, mas o principal é a finalização com creme de pentear.


Que ajuda a definir as ondas sem deixar o cabelo pesado, diminui o frizz e mantém o formato por mais tempo.


O segredo do ondulado é não pentear seco, hidratar bem e finalizar com o cabelo ainda úmido, amassando de baixo para cima para a onda se formar do jeito certo.


O pente de ondas é uma perfeira escolha para este tipo de cabelo. Touca de cetim é essencial, não se esqueça`,

imagem: "https://images.pexels.com/photos/35267458/pexels-photo-35267458.jpeg"

},


"cabelo-2": {

titulo: "Cabelo cacheado",

texto: `O cabelo cacheado tem vários ancestrais, os povos africanos, por exemplo. Pessoas negras, afrodescendentes e latinas são alguns dos grupos que mais tinham esse cabelo em alta, como parte da sua identidade e cultura.


E para cuidar desses cachos, eles usam vários métodos, alguns eram: fitagem, dedoliss, plopping, pré-poo e secar com difusor, mas o principal é a hidratação profunda.


Que ajuda a devolver a água que o cacho perde com facilidade, diminui o frizz, deixa o cacho mais definido, macio e com brilho.


O segredo do cacheado é nunca pentear seco, lavar com menos shampoo e mais creme, hidratar toda semana e finalizar com o cabelo bem úmido, usando creme de pentear e óleo finalizador para selar tudo.`,

imagem: "https://images.pexels.com/photos/3880274/pexels-photo-3880274.jpeg"

},


"cabelo-3": {

titulo: "Cabelo crespo",

texto: `O cabelo crespo tem vários ancestrais, os povos africanos, por exemplo. Pessoas negras, afrodescendentes e de países como Nigéria, Angola, Congo e Moçambique são alguns dos grupos que mais tinham esse cabelo em alta, como símbolo de força, ancestralidade e identidade.


E para cuidar desse crespo, eles usam vários métodos, alguns eram: umectação com óleos, pré-poo, fitagem, twist e secar com difusor ou ao natural, mas o principal é a nutrição profunda.


Que ajuda a repor os óleos naturais que o fio crespo perde mais rápido, diminui o ressecamento e a quebra, deixa o cabelo mais macio, forte e com mais definição.


O segredo do crespo é hidratar sempre, usar óleos e manteigas para selar, não pentear seco, dormir com touca ou fronha de cetim e respeitar o volume natural, sem tentar alisar para se encaixar.`,

imagem: "https://images.pexels.com/photos/10078294/pexels-photo-10078294.jpeg"

},


// BEM-ESTAR MENTAL


"mental-0": {

titulo: "Mentalidade feminina",

texto: `A mentalidade feminina não é sobre ser frágil ou ser forte o tempo todo, é sobre aprender a se conhecer e se respeitar.


É entender que você não precisa se comparar com ninguém, nem com a menina do Instagram, nem com a fulana da escola, porque cada mulher tem seu tempo, seu corpo e sua história.


É aprender a dizer não sem culpa, ninguém tem direto sobre seu corpo, apenas você mesma. É entender que você pode e deve falar "Não" ao se sentir desconfortável.


É cuidar da sua mente como você cuida da sua aparência, se permitir descansar, chorar quando precisar, pedir ajuda e também comemorar suas conquistas, mesmo as pequenas.


É parar de se cobrar perfeição e começar a se olhar com mais carinho, entender que TPM, cansaço, insegurança e dias ruins fazem parte, mas não te definem.


No final, mentalidade feminina é isso: ter personalidade forte, saber o seu valor, cuidar de si por dentro e por fora e escolher todos os dias ser a sua melhor versão, não para agradar os outros, mas para se sentir bem consigo mesma.`,

imagem: "https://images.pexels.com/photos/2258357/pexels-photo-2258357.jpeg"

},


"mental-1": {

titulo: "Visão de corpo",

texto: `Visão de corpo é a forma como você enxerga o seu próprio corpo, e nem sempre essa visão é real. Muitas vezes a gente se olha no espelho e só consegue enxergar defeitos, mesmo que todo mundo ao redor veja uma menina bonita e saudável.


Isso acontece porque a nossa visão é influenciada por tudo que a gente consome, fotos com filtro, corpos editados, comentários maldosos e comparações o tempo todo. Com isso, a gente começa a acreditar que o corpo normal, com celulite, estria, barriga que muda com o ciclo e dias de inchaço, é um corpo errado.


Só que nenhum corpo é idêntico, cada garota tem seu biotipo, sua genética e sua fase. O corpo muda com a TPM, com o sono, com a alimentação e com o crescimento, e isso não significa que ele está feio, só significa que ele é real e está funcionando.


Ter uma visão mais saudável do corpo é aprender a olhar para si com mais carinho, parar de se comparar com a internet e perceber que seu corpo não precisa ser perfeito para ser bonito, ele só precisa ser cuidado e respeitado.


As vezes, a garota que você se compara é a mesma que se compara com você. Beleza é relativa, não há classificação cientifíca para "feio" e "bonito". Você é o que escolhe ser, então, deixe de ser influênciada pela internet.`,

imagem: "https://images.pexels.com/photos/17082831/pexels-photo-17082831.jpeg"

},


"mental-2": {

titulo: "Amizades",

texto: `Amizade de verdade não é sobre estar juntas o tempo todo, é sobre saber que você pode contar com aquela pessoa mesmo nos dias ruins. Uma amiga boa não te diminui, não faz piada do seu jeito, não te deixa de lado para se encaixar em outro grupo e não compete com você. Ela comemora suas conquistas, te defende quando você não está perto e te fala a verdade com carinho.


Os gregos já entendiam isso há muito tempo e tinham um nome para esse amor, philia. Para eles, não era um amor menor que o romântico, era um amor profundo, de respeito, lealdade e admiração, aquele que você sente quando encontra alguém que te entende de verdade e te faz ser melhor.


Eles acreditavam que era totalmente possível se apaixonar por uma amizade, não de um jeito romântico, mas de um jeito de alma. Por isso diziam que às vezes sua alma gêmea não vai ser um interesse romântico, vai ser aquela amiga que te conhece mais que todo mundo, que sabe quando você está mal só pelo olhar e fica do seu lado sem pedir nada em troca.


Também é normal as amizades mudarem, algumas vão embora, outras ficam, e isso não significa que você fez algo errado. Às vezes as pessoas só seguem caminhos diferentes, e aprender a deixar ir também faz parte de crescer, mesmo que doa como o fim de um relacionamento.


No final, é melhor ter uma amiga verdadeira do que várias que só estão do seu lado quando é conveniente. Escolha amizades que te deixam leve, que te deixam ser você mesma, que respeitam seus limites e que cuidam de você como você cuida delas, porque algumas amizades não são só amizades, são encontros de almas.


`,

imagem: "https://images.pexels.com/photos/33393745/pexels-photo-33393745.jpeg"

},


"mental-3": {

titulo: "Namoros",

texto: `Namoro bom não é sobre viver grudada na outra pessoa o tempo todo, é sobre duas pessoas que se escolhem, mas continuam sendo elas mesmas.


Dependência emocional é quando você começa a achar que só é feliz se a outra pessoa estiver por perto, que só tem valor se ela te responder ou te elogiar. Aí qualquer demora, qualquer briga ou qualquer mudança de humor vira um desespero, e você vai se anulando aos poucos para não perder a pessoa, deixando de sair com suas amigas, de cuidar de si e de fazer o que gosta.


Um relacionamento saudável é quando você tem sua vida, seus sonhos, suas amizades e seu tempo sozinha, e a outra pessoa tem a dela também. Vocês se somam, não se completam por falta, vocês se escolhem porque querem estar juntas, não porque precisam.


Lembre-se, antes de ser namorada de alguém, você é você. Cuide da sua autoestima, tenha seus próprios planos e aprenda a ficar bem sozinha também. Quem te ama de verdade não vai querer te prender, vai querer te ver crescendo. Nada de mandar mensagem duas horas da manhã se declarando pra ex, se valoriza`,

imagem: "https://images.pexels.com/photos/5911154/pexels-photo-5911154.jpeg"

},


// CORPO


"corpo-0": {

titulo: "Cuidados específicos",

texto: `Cuidados específicos com o corpo feminino começam por conhecer o seu próprio corpo e respeitar cada fase dele. O corpo da mulher muda o tempo todo, com o ciclo, com a TPM, com o crescimento e com os hormônios, e isso é normal. Não adianta se comparar com outras meninas, porque cada uma tem seu biotipo, seu ritmo e suas necessidades.


Na higiene, o ideal é manter tudo simples, sem exageros. Lave a região íntima só com água e sabonete neutro, sem produtos com cheiro forte, use calcinha de algodão, evite ficar muito tempo com roupa úmida ou apertada e troque o absorvente com frequência durante a menstruação. Isso ajuda a evitar irritações, coceiras e infecções.


Na saúde, é importante observar seu ciclo, anotar quando vem a menstruação, como você se sente, se tem muita cólica, inchaço ou cansaço. Beber bastante água, comer bem, dormir direito e se movimentar ajudam muito a diminuir esses sintomas. E ir ao ginecologista regularmente, mesmo sem sentir dor, faz parte do cuidado, é o momento de tirar dúvidas e fazer exames de rotina.


E o cuidado mais importante é o emocional. Respeite seus limites, descanse quando estiver cansada, não se culpe por estar mais sensível em alguns dias e não force seu corpo a se encaixar em um padrão. Cuidar do corpo feminino é cuidar do físico e da mente ao mesmo tempo, com carinho, paciência e atenção.


Anotacão: Lembre-se, você é mulher, não tenha vergonha de pedir absorvente em público ou conversar com amigas sobre seu ciclo, essa é a sua natureza, não rejeite ela.`,

imagem: "https://images.pexels.com/photos/5885509/pexels-photo-5885509.jpeg"

},


"corpo-1": {

titulo: "Emagrecer",

texto: `Para ter uma alimentação mais saudável e equilibrada no dia a dia, comece mudando o café da manhã. Ao invés de ser só pão e café, experimente uma mistura de iogurte natural, com aveia, chia, que ajuda a dar saciedade, e alguma fruta que você goste. Além de gostoso, te deixa saciada até a hora do almoço, te afastando de comer besteiras durante o dia.


No almoço, coma como preferir, sem medo de comer. Um prato de comida faz parte de uma alimentação equilibrada, só não se esqueça da salada. O verde é essencial no almoço, ele ajuda na digestão, dá mais vitaminas e deixa a refeição mais completa.


No café da tarde, opte por algo leve, como frutas ou pão com presunto e queijo, é possível encaixá-lo em uma rotina saudável. Na janta, comida comum, sem precisar inventar muito, o importante é comer com calma e prestar atenção no seu corpo.


E não se esqueça, exercícios e água, sempre. Beber bastante água durante o dia faz muita diferença na disposição, na pele e no funcionamento do corpo. Água com chia é uma opção perfeita para se hidratar e variar um pouco.`,

imagem: "https://images.pexels.com/photos/5714506/pexels-photo-5714506.jpeg"

},


"corpo-2": {

titulo: "Engordar",

texto: `Para ganhar peso de forma saudável, o mais importante não é comer qualquer coisa em excesso, é comer bem e com constância.


O foco deve ser em refeições completas e nutritivas ao longo do dia. No café da manhã, por exemplo, uma mistura de iogurte, aveia, chia e fruta já ajuda a começar o dia com energia. No almoço e na janta, um prato com arroz, feijão, uma proteína como frango, carne ou ovo, e bastante salada e legumes, ajuda o corpo a se desenvolver de forma equilibrada.


Nos lanches, opte por coisas que realmente nutrem, como pão com queijo, vitaminas de fruta com leite, pasta de amendoim, castanhas e iogurte. Esses alimentos ajudam a dar mais energia durante o dia, sem precisar ficar beliscando besteira toda hora.


E não adianta só comer, é preciso se movimentar também. Exercícios de força, como musculação, ajudam o corpo a transformar essa alimentação em massa muscular e não só em gordura. E claro, beber bastante água sempre, porque hidratação também faz parte do ganho saudável.


O mais importante é respeitar seu corpo e seu ritmo, cada corpo ganha peso em um tempo diferente.`,

imagem: "https://images.pexels.com/photos/20087473/pexels-photo-20087473.jpeg"

},


"corpo-3": {

titulo: "Alimentação",

texto: `Alimentação é uma das partes mais importantes do autocuidado, porque tudo que você come reflete no seu corpo, na sua pele, no seu cabelo e até no seu humor.


Não é sobre fazer dieta perfeita ou se proibir de comer o que gosta, é sobre equilíbrio. Comer bem na maior parte do tempo, com arroz, feijão, proteínas, frutas, verduras e legumes, e se permitir comer um doce ou uma besteira de vez em quando, sem culpa. Quando a alimentação vira uma obrigação cheia de regras, ela deixa de ser cuidado e vira estresse.


Outro ponto importante é prestar atenção em como você come, não só no que você come. Comer com calma, sem pressa, beber bastante água durante o dia e não pular refeições ajuda o corpo a funcionar melhor, dá mais disposição e evita aquela sensação de cansaço e irritação, principalmente durante a TPM.


No final, uma boa alimentação é aquela que te deixa com energia, que cuida do seu corpo de dentro para fora e que cabe na sua vida real. Não precisa ser perfeita, só precisa ser constante, com carinho e sem se comparar com a alimentação de ninguém.`,

imagem: "https://images.pexels.com/photos/36595882/pexels-photo-36595882.jpeg"

},


"corpo-4": {

titulo: "Treinos",

texto: `Treinos são uma parte muito importante do autocuidado, não só para o corpo, mas também para a mente. Treinar ajuda a ter mais disposição, a dormir melhor, a diminuir o estresse e a se sentir mais confiante, independente do seu objetivo.


Na academia, você tem mais aparelhos e pesos para variar os treinos, trabalhar força, resistência e postura. O ideal é começar devagar, com cargas leves, aprender a execução certa e ir aumentando aos poucos, sem se comparar com quem já treina há muito tempo. E se puder, peça ajuda para um professor da academia para montar um treino que faça sentido para você.


Se não conseguir ir para a academia, dá para treinar em casa mesmo, sem desculpa. Com um tapete, uma garrafa de água como peso e um espaço pequeno já dá para fazer um treino completo. Agachamento, flexão adaptada, prancha, abdominal e alongamento já fazem muita diferença quando feitos com constância.


Uma ótima dica para treinar em casa é seguir a Olena no YouTube, ela tem treinos curtos, bem explicados e que dá para fazer no quarto mesmo, sem precisar de muito equipamento. O segredo não é treinar perfeito, é treinar com frequência, respeitar seu corpo, beber água e descansar bem depois.`,

imagem: "https://images.pexels.com/photos/36990304/pexels-photo-36990304.png",

youtube: "https://youtube.com/@olenastarodubets?si=JCOPGbkk9TJbbTa8"

},


// MUNDO FEMININO


"mundo-0": {

titulo: "Lendas femininas",

texto: `Já ouviu sobre a Malala, correto? Vamos entender mais sua história e outras mulheres inspiradoras.


Malala Yousafzai é uma das mulheres mais inspiradoras do mundo, ela ficou conhecida por lutar pelo direito das meninas de estudar, mesmo vivendo em um lugar onde isso era proibido. Ela sofreu um atentado por defender a educação, mas não desistiu, continuou falando, escreveu um livro e se tornou a pessoa mais jovem a ganhar o Prêmio Nobel da Paz. Malala mostra que a voz de uma menina pode mudar o mundo inteiro.


Joana d'Arc foi uma jovem francesa que, com apenas 17 anos, liderou um exército e mudou a história da França. Naquela época, ninguém acreditava que uma menina camponesa pudesse comandar soldados, mas ela tinha tanta coragem e fé no que acreditava que conseguiu. Ela foi julgada e condenada de forma injusta, mas até hoje é lembrada como símbolo de coragem, força e de não desistir dos seus ideais, mesmo quando todo mundo duvida de você.


Maria da Penha é uma brasileira que transformou sua dor em luta para proteger milhares de mulheres. Ela sofreu violência doméstica por anos e, depois de quase perder a vida, decidiu não se calar e lutar por justiça. Graças a ela, hoje existe a Lei Maria da Penha, que protege mulheres em todo o Brasil. Ela mostra que uma mulher pode transformar uma história triste em uma lei que salva vidas.


Anne Frank foi uma adolescente que, mesmo vivendo escondida durante a guerra, nunca deixou de sonhar e de escrever. Com apenas 13 anos, ela começou a escrever um diário contando seus medos, seus sonhos e sua vontade de ser escritora. Ela não sobreviveu à guerra, mas seu diário sobreviveu e hoje é lido no mundo inteiro. Anne mostra que mesmo nos momentos mais difíceis, escrever e sonhar ainda é uma forma de resistir.


Greta Thunberg é uma adolescente sueca que começou sozinha, com um cartaz, faltando à escola para protestar pelo clima. Todo mundo riu dela no começo, mas ela não desistiu e acabou inspirando milhões de jovens ao redor do mundo a lutarem pelo planeta. Greta mostra que você não precisa ser adulta, rica ou famosa para começar uma mudança, basta ter coragem de falar o que ninguém quer ouvir.

`,

imagem: "https://images.pexels.com/photos/40259569/pexels-photo-40259569.jpeg"

},


"mundo-1": {

titulo: "Feminismo",

texto: `Feminismo não é sobre odiar homens, nem sobre querer ser melhor que eles. O conceito real é muito mais simples, é sobre igualdade. É sobre mulheres e homens terem os mesmos direitos, as mesmas oportunidades e o mesmo respeito, e sobre uma menina poder estudar, trabalhar, falar o que pensa e escolher o que quer para a própria vida.


Muita gente pensa que feminismo é o contrário de machismo, mas não é. Machismo é achar que um gênero é superior ao outro, feminismo é lutar para que ninguém seja superior a ninguém. Ser antifeminista é ser contra o voto feminino, mulheres estudarem, trabalharem e falarem em público. É muito fácil falar sobre o feminismo, quando precisou dele para ter voz.


É também sobre poder andar na rua sem medo, não ser interrompida quando fala, não ser julgada pela roupa que veste e não ter que provar o tempo todo que merece estar onde está. É sobre uma mulher poder ser dona de casa se ela quiser, mas também poder ser empresária, jogadora, presidente ou o que ela quiser, sem que ninguém diga que aquilo não é lugar para ela.


No final, feminismo é só isso, querer um mundo onde ser mulher não seja motivo para ganhar menos, para ter medo ou para ser silenciada. É uma luta por liberdade, por respeito e por escolha, para todas as meninas de hoje e para as que ainda vão nascer.`,

imagem: "https://images.pexels.com/photos/6371845/pexels-photo-6371845.jpeg"

},


"mundo-2": {

titulo: "Femismo",

texto: `Femismo é diferente de feminismo, e é importante não confundir os dois. Enquanto o feminismo luta por igualdade entre mulheres e homens, o femismo é usado para falar sobre a ideia de que as mulheres seriam superiores aos homens.


É por isso que o femismo é considerado ruim, porque ele faz exatamente o que o machismo faz, só que ao contrário. Em vez de buscar respeito e direitos iguais, ele busca superioridade, ódio e vingança, e isso nunca vai construir um mundo justo para ninguém.


Quando uma luta que era por igualdade vira uma luta por superioridade, ela perde o sentido. Ninguém deveria ser tratado como menor por ser homem ou por ser mulher, e defender que um gênero mande no outro só cria mais briga, mais preconceito e mais divisão.


Por isso, o feminismo de verdade é contra o femismo também. Porque o objetivo não é trocar quem manda, é acabar com a ideia de que alguém tem que mandar no outro.`,

imagem: "https://images.pexels.com/photos/6487156/pexels-photo-6487156.jpeg"

},


"mundo-3": {

titulo: "Matrimônio",

texto: `Ninguém é obrigada a se casar ou a ter filhos, e isso precisa ser dito com todas as letras. Casar e ter filhos pode ser um sonho lindo para muitas mulheres, mas também pode não ser o sonho de outras, e as duas escolhas são válidas.


Por muito tempo, ensinaram que uma mulher só seria completa se casasse e fosse mãe, como se a vida dela só fizesse sentido depois disso. Mas uma mulher pode ser completa sendo solteira, casada, com filhos, sem filhos, viajando, estudando, trabalhando ou só vivendo no seu tempo. Não existe um único jeito certo de ser mulher.


O mais importante é que seja uma escolha, e não uma obrigação. Casar por pressão da família, da igreja ou da sociedade, ou ter filhos por medo de ficar sozinha, nunca vai trazer felicidade de verdade. Uma escolha feita com amor e com vontade tem muito mais valor do que uma escolha feita com medo.


No final, cada mulher tem o direito de decidir o que quer para a própria vida. Seja casar aos 20, aos 40 ou nunca casar, seja ter 3 filhos ou nenhum, o que importa é que ela seja livre para escolher o seu próprio caminho, sem culpa e sem julgamento.`,

imagem: "https://images.pexels.com/photos/29891244/pexels-photo-29891244.jpeg"

},


"mundo-4": {

titulo: "Patriarcado estrutural",

texto: `O patriarcado estrutural não é sobre um homem específico ser ruim, é sobre um sistema que existe há muito tempo e que coloca o homem como o padrão e a mulher como inferior. Ele está nas leis, nas empresas, nas famílias, nas escolas e até nas piadas que a gente ouve todo dia, sem perceber.


É por causa dele que, muitas vezes, uma mulher precisa se esforçar o dobro para ser levada a sério no trabalho, que ela ganha menos fazendo a mesma coisa, que ela é interrompida quando fala ou que ela tem medo de andar na rua sozinha à noite. Não é porque ela é fraca, é porque o sistema foi feito para favorecer os homens desde o começo.


Ele também aparece nas coisas pequenas, como quando dizem que menina tem que ser delicada e quieta, que homem não chora, que rosa é de menina e azul é de menino, ou que cuidar da casa e dos filhos é só obrigação da mulher. Essas ideias vão se repetindo tanto que a gente acaba achando que é normal, mas na verdade é o patriarcado ensinando desde criança o que cada um pode ou não pode ser.


Um detalhe que mostra muito bem como esse sistema funciona está até nas palavras. Por isso, o matrimônio vem de mãe e se remete ao casamento, enquanto patrimônio vem de pai e se remete a dinheiro. Ou seja, desde a língua a mulher foi ligada ao casamento e ao cuidado, e o homem foi ligado aos bens, ao dinheiro e ao poder.


Entender o patriarcado estrutural não é sobre odiar homens, é sobre perceber que o problema é muito maior do que uma pessoa só. Quando a gente entende isso, consegue questionar essas regras, mudar a forma como a gente pensa e construir um mundo onde mulheres e homens tenham as mesmas chances, os mesmos direitos e a mesma liberdade para ser quem são.`,

imagem: "https://images.pexels.com/photos/7202922/pexels-photo-7202922.jpeg"

},


"mundo-5": {

titulo: "Valorização feminina",

texto: `Valorização feminina é sobre reconhecer que a mulher tem valor por quem ela é, e não só pelo que ela faz pelos outros. Por muito tempo, ensinaram que a mulher tinha que ser bonita, quieta, prestativa e perfeita o tempo todo para ser valorizada, mas o valor de uma mulher não está em agradar ninguém. Se valorizar é se olhar com carinho, respeitar o seu corpo, a sua história, a sua inteligência e os seus sentimentos.


É também sobre valorizar outras mulheres, em vez de competir com elas. Quando uma mulher apoia a outra, elogia, escuta e torce pela vitória dela, todas crescem juntas. Mulher não é rival de mulher, mulher é força para mulher. E parte dessa valorização é entender que nenhuma mulher merece ser diminuída, interrompida, comparada ou tratada como se fosse menos.


Valorizar uma mulher também é respeitar o corpo dela e o não dela. Estupro e abuso não são sobre amor ou roupa, são sobre poder e falta de respeito. É quando alguém toca, força ou obriga outra pessoa a fazer algo sexual sem o consentimento dela. Consentimento é quando a pessoa quer, diz sim de forma livre e pode mudar de ideia a qualquer momento. Se não tem um sim claro, não é consentimento, é abuso.


E é muito importante dizer isso, a culpa nunca é da vítima. Nunca é por causa da roupa, do horário, de ter saído ou de ter confiado em alguém. A culpa é sempre de quem escolheu abusar. Nenhuma menina ou mulher provoca o abuso, e nenhuma merece passar por isso.


Sim, na sociedade atual a mulher sofre apenas por ser mulher e os dados não mentem. Histórias reais mostram cuidados que deveremos ter. Histórias reais mostram porque deveremos ter cuidado.


HISTÓRIA 1 — LARISSA ALMEIDA, 21 ANOS


Em julho de 2020, Larissa Almeida, de 21 anos, passou por uma situação de assédio sexual enquanto estava em um trem no Rio de Janeiro. Durante a viagem, percebeu que um homem a observava insistentemente e praticava atos obscenos diante dela. Sentindo-se desconfortável, decidiu registrar o ocorrido com o celular.


Larissa denunciou o caso à polícia e tornou o episódio público. Posteriormente, relatou que estava recebendo ameaças da esposa do homem denunciado. Sua história ganhou repercussão e chamou atenção para a insegurança que muitas mulheres enfrentam em espaços públicos, inclusive durante atividades tão comuns quanto voltar para casa de transporte público.


HISTÓRIA 2 — JANE DOE, 20 ANOS


Em outubro de 2024, uma estudante de 20 anos da Universidade Cornell, nos Estados Unidos, denunciou ter sofrido violência sexual em uma residência ligada à fraternidade universitária Chi Phi. Segundo a ação judicial apresentada por ela em setembro de 2026, sete integrantes da fraternidade teriam participado das agressões. A estudante relatou que não tinha condições de consentir com o que aconteceu.


O caso provocou grande repercussão devido à forma como a denúncia foi inicialmente conduzida. A estudante entrou com uma ação judicial contra os sete homens e outras instituições que, segundo ela, falharam em protegê-la. A investigação criminal foi reaberta em setembro de 2026. Os acusados negaram as alegações, e a denúncia ainda precisa ser apurada pela Justiça. O caso levanta questões importantes sobre o acolhimento das vítimas e a responsabilidade das instituições diante de denúncias de violência sexual.


`,

imagem: "https://images.pexels.com/photos/6003787/pexels-photo-6003787.jpeg

"mundo-5": {

titulo: "Valorização feminina",

texto: `Valorização feminina é sobre reconhecer que a mulher tem valor por quem ela é, e não só pelo que ela faz pelos outros. Por muito tempo, ensinaram que a mulher tinha que ser bonita, quieta, prestativa e perfeita o tempo todo para ser valorizada, mas o valor de uma mulher não está em agradar ninguém. Se valorizar é se olhar com carinho, respeitar o seu corpo, a sua história, a sua inteligência e os seus sentimentos.


É também sobre valorizar outras mulheres, em vez de competir com elas. Quando uma mulher apoia a outra, elogia, escuta e torce pela vitória dela, todas crescem juntas. Mulher não é rival de mulher, mulher é força para mulher. E parte dessa valorização é entender que nenhuma mulher merece ser diminuída, interrompida, comparada ou tratada como se fosse menos.


Valorizar uma mulher também é respeitar o corpo dela e o não dela. Estupro e abuso não são sobre amor ou roupa, são sobre poder e falta de respeito. É quando alguém toca, força ou obriga outra pessoa a fazer algo sexual sem o consentimento dela. Consentimento é quando a pessoa quer, diz sim de forma livre e pode mudar de ideia a qualquer momento. Se não tem um sim claro, não é consentimento, é abuso.


E é muito importante dizer isso, a culpa nunca é da vítima. Nunca é por causa da roupa, do horário, de ter saído ou de ter confiado em alguém. A culpa é sempre de quem escolheu abusar. Nenhuma menina ou mulher provoca o abuso, e nenhuma merece passar por isso.


Sim, na sociedade atual a mulher sofre apenas por ser mulher e os dados não mentem. Histórias reais mostram cuidados que deveremos ter. Histórias reais mostram porque deveremos ter cuidado.


HISTÓRIA 1 — LARISSA ALMEIDA, 21 ANOS


Em julho de 2020, Larissa Almeida, de 21 anos, passou por uma situação de assédio sexual enquanto estava em um trem no Rio de Janeiro. Durante a viagem, percebeu que um homem a observava insistentemente e praticava atos obscenos diante dela. Sentindo-se desconfortável, decidiu registrar o ocorrido com o celular.


Larissa denunciou o caso à polícia e tornou o episódio público. Posteriormente, relatou que estava recebendo ameaças da esposa do homem denunciado. Sua história ganhou repercussão e chamou atenção para a insegurança que muitas mulheres enfrentam em espaços públicos, inclusive durante atividades tão comuns quanto voltar para casa de transporte público.


HISTÓRIA 2 — JANE DOE, 20 ANOS


Em outubro de 2024, uma estudante de 20 anos da Universidade Cornell, nos Estados Unidos, denunciou ter sofrido violência sexual em uma residência ligada à fraternidade universitária Chi Phi. Segundo a ação judicial apresentada por ela em setembro de 2026, sete integrantes da fraternidade teriam participado das agressões. A estudante relatou que não tinha condições de consentir com o que aconteceu.


O caso provocou grande repercussão devido à forma como a denúncia foi inicialmente conduzida. A estudante entrou com uma ação judicial contra os sete homens e outras instituições que, segundo ela, falharam em protegê-la. A investigação criminal foi reaberta em setembro de 2026. Os acusados negaram as alegações, e a denúncia ainda precisa ser apurada pela Justiça. O caso levanta questões importantes sobre o acolhimento das vítimas e a responsabilidade das instituições diante de denúncias de violência sexual.


`,

imagem: "https://images.pexels.com/photos/6003787/pexels-photo-6003787.jpeg"

}


*/


/* CONTROLE DAS TELAS */

function mostrarTela(tela) {
  document.querySelectorAll(".tela").forEach(item => {
    item.classList.remove("ativa");
  });

  tela.classList.add("ativa");
  window.scrollTo(0, 0);
}

const inicio = document.getElementById("inicio");
const menu = document.getElementById("menu");
const categoriaTela = document.getElementById("categoria-tela");
const leituraTela = document.getElementById("leitura-tela");

let categoriaAtual = null;
let conteudoPendente = null;
let liberarConteudo = false;


/* BOTÃO CONTINUAR */

document.getElementById("continuar").addEventListener("click", () => {
  mostrarTela(menu);
});


/* CRIAR BOTÕES DAS CATEGORIAS */

const areaCategorias = document.getElementById("botoes-categorias");

Object.keys(categorias).forEach((id, indice) => {
  const botao = document.createElement("button");

  botao.className = "categoria";

  botao.innerHTML = `
    ${categorias[id].nome}
    <span>${String(indice + 1).padStart(2, "0")} →</span>
  `;

  botao.addEventListener("click", () => abrirCategoria(id));

  areaCategorias.appendChild(botao);
});


/* ABRIR UMA CATEGORIA */

function abrirCategoria(id) {
  categoriaAtual = id;

  const categoria = categorias[id];

  document.getElementById("categoria-etiqueta").textContent =
    categoria.nome.toUpperCase();

  document.getElementById("titulo-categoria").textContent =
    categoria.nome;

  document.getElementById("descricao-categoria").textContent =
    categoria.descricao;

  const area = document.getElementById("botoes-assuntos");

  area.innerHTML = "";

  categoria.assuntos.forEach((assunto, indice) => {
    const botao = document.createElement("button");

    botao.className = "assunto";

    botao.innerHTML = `
      ${assunto}
      <span>${String(indice + 1).padStart(2, "0")} →</span>
    `;

    botao.addEventListener("click", () => {
      abrirConteudo(id + "-" + indice);
    });

    area.appendChild(botao);
  });

  mostrarTela(categoriaTela);
}


/* ABRIR UM CONTEÚDO */

function abrirConteudo(id) {
  const conteudo = conteudos[id];

  if (!conteudo) {
    alert("Este conteúdo ainda não está disponível.");
    return;
  }

  if (id === "mundo-5" && !liberarConteudo) {
    conteudoPendente = id;
    mostrarTela(document.getElementById("aviso-tela"));
    return;
  }

  liberarConteudo = false;

  document.getElementById("titulo-leitura").textContent =
    conteudo.titulo;

  document.getElementById("etiqueta-leitura").textContent =
    categorias[categoriaAtual].nome.toUpperCase();

  const imagem = document.getElementById("imagem-leitura");

  imagem.src = conteudo.imagem;
  imagem.alt = "Imagem sobre " + conteudo.titulo;

  const areaTexto = document.getElementById("texto-leitura");

  areaTexto.innerHTML = "";

  conteudo.texto.split("\n\n").forEach(paragrafo => {
    const p = document.createElement("p");
    p.textContent = paragrafo;
    areaTexto.appendChild(p);
  });

  const areaLink = document.getElementById("area-link");
  const link = document.getElementById("link-externo");

  if (conteudo.youtube) {
    areaLink.hidden = false;
    link.href = conteudo.youtube;
  } else {
    areaLink.hidden = true;
    link.href = "#";
  }

  mostrarTela(leituraTela);
}


/* BOTÕES DE VOLTAR */

document.getElementById("voltar-menu").addEventListener("click", () => {
  mostrarTela(menu);
});

document.getElementById("voltar-categoria").addEventListener("click", () => {
  mostrarTela(categoriaTela);
});


/* AVISO DE TEMA SENSÍVEL */

document.getElementById("continuar-aviso").addEventListener("click", () => {
  liberarConteudo = true;

  if (conteudoPendente) {
    const id = conteudoPendente;
    conteudoPendente = null;
    abrirConteudo(id);
  }
});

document.getElementById("voltar-aviso").addEventListener("click", () => {
  mostrarTela(categoriaTela);
});


/* REGISTRO DO SERVICE WORKER */

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch(erro => console.log("Service Worker:", erro));
  });
}
