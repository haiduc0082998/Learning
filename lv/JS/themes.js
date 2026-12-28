/* =========================================================
   Chủ đề yêu thích — AI cá nhân hóa nội dung học
   Người dùng chọn (hoặc tự gõ) sở thích: xe tăng, bóng đá, vũ trụ…
   → từ vựng theo chủ đề, bài toán/vật lý "đóng vai" theo chủ đề,
     mô phỏng đổi hình (xe tăng bắn đạn, sút bóng, phóng tên lửa…),
     mạch điện mẫu, tranh minh họa, lời chào của Trợ lý AI.
   ========================================================= */
(function(){
  if (!window.LV) return;
  var esc = LV.esc;

  function V(w, m, ipa, e, ex){ return [w, m, ipa, e, ex]; }
  var PACKS = {
    tank: { name: 'Xe tăng', emoji: '🪖', art: 'tank', kw: ['xe tang', 'tank', 'quan su', 'quan doi', 'linh', 'phao', 'thiet giap', 'chien tranh'],
      n: { mover: 'Một chiếc xe tăng', speed: [24, 60], shooter: 'Pháo của xe tăng', obj: 'viên đạn tập', place: 'Bãi tập lái xe tăng', group: 'Một đại đội', item: 'xe tăng', attr: 'là xe chỉ huy', fall: 'Một chiếc mũ bảo hiểm rơi từ nóc tháp pháo', heavy: { name: 'Một xe tăng', t: [30, 50], area: [4, 5] }, device: 'đèn pha xe tăng', skin: 'tank' },
      vocab: [V('tank', 'Xe tăng', '/tæŋk/', '🪖', 'The tank moved slowly across the field.'), V('track', 'Bánh xích', '/træk/', '⛓️', 'Tanks use tracks instead of wheels.'), V('turret', 'Tháp pháo', '/ˈtɜːrɪt/', '🗼', 'The turret can turn all the way around.'), V('cannon', 'Khẩu pháo', '/ˈkænən/', '💥', 'The cannon is long and heavy.'), V('armor', 'Lớp giáp', '/ˈɑːrmər/', '🛡️', 'Thick armor protects the crew.'), V('engine', 'Động cơ', '/ˈendʒɪn/', '⚙️', 'The engine is very powerful.'), V('crew', 'Kíp lái', '/kruː/', '👥', 'A tank crew has four people.'), V('commander', 'Chỉ huy', '/kəˈmændər/', '🎖️', 'The commander gives orders.'), V('camouflage', 'Ngụy trang', '/ˈkæməflɑːʒ/', '🌿', 'The green camouflage hides the tank.'), V('periscope', 'Kính tiềm vọng', '/ˈperɪskoʊp/', '🔭', 'The driver looks through a periscope.'), V('fuel', 'Nhiên liệu', '/ˈfjuːəl/', '⛽', 'Tanks need a lot of fuel.'), V('museum', 'Bảo tàng', '/mjuˈziːəm/', '🏛️', 'We saw an old tank in the museum.')] },
    football: { name: 'Bóng đá', emoji: '⚽', art: 'football', kw: ['bong da', 'football', 'soccer', 'messi', 'ronaldo', 'cau thu', 'world cup', 'the thao'],
      n: { mover: 'Một cầu thủ chạy cánh', speed: [18, 30], shooter: 'Một cầu thủ', obj: 'quả bóng', place: 'Sân bóng mini', group: 'Một câu lạc bộ', item: 'cầu thủ', attr: 'là tiền đạo', fall: 'Quả bóng rơi từ trên khán đài', heavy: { name: 'Xe lu sân cỏ', t: [2, 4], area: [1, 2] }, device: 'đèn chiếu sân vận động', skin: 'ball' },
      vocab: [V('goal', 'Bàn thắng / khung thành', '/ɡoʊl/', '🥅', 'He scored a goal in the last minute.'), V('goalkeeper', 'Thủ môn', '/ˈɡoʊlkiːpər/', '🧤', 'The goalkeeper caught the ball.'), V('referee', 'Trọng tài', '/ˌrefəˈriː/', '🟨', 'The referee showed a yellow card.'), V('penalty', 'Quả phạt đền', '/ˈpenəlti/', '🎯', 'They won on penalties.'), V('striker', 'Tiền đạo', '/ˈstraɪkər/', '⚡', 'Our striker is very fast.'), V('stadium', 'Sân vận động', '/ˈsteɪdiəm/', '🏟️', 'The stadium was full of fans.'), V('coach', 'Huấn luyện viên', '/koʊtʃ/', '📋', 'The coach changed the tactics.'), V('match', 'Trận đấu', '/mætʃ/', '🆚', 'The match ended 2–1.'), V('kick', 'Sút / đá', '/kɪk/', '🦵', 'Kick the ball to me!'), V('fan', 'Cổ động viên', '/fæn/', '📣', 'Thousands of fans sang together.')] },
    space: { name: 'Vũ trụ', emoji: '🚀', art: 'space', kw: ['vu tru', 'space', 'ten lua', 'hanh tinh', 'thien van', 'nasa', 'sao', 'phi hanh gia'],
      n: { mover: 'Một xe tự hành trên Sao Hỏa', speed: [1, 5], shooter: 'Bệ phóng mô hình', obj: 'tên lửa nước', place: 'Trạm nghiên cứu trên Mặt Trăng', group: 'Một đội phi hành', item: 'phi hành gia', attr: 'là kỹ sư', fall: 'Một thiết bị rơi từ bệ phóng', heavy: { name: 'Một xe tự hành', t: [1, 2], area: [1, 1] }, device: 'đèn tín hiệu tàu vũ trụ', skin: 'rocket' },
      vocab: [V('planet', 'Hành tinh', '/ˈplænɪt/', '🪐', 'Jupiter is the largest planet.'), V('rocket', 'Tên lửa', '/ˈrɑːkɪt/', '🚀', 'The rocket launched at dawn.'), V('astronaut', 'Phi hành gia', '/ˈæstrənɔːt/', '👨‍🚀', 'The astronaut walked on the Moon.'), V('galaxy', 'Thiên hà', '/ˈɡæləksi/', '🌌', 'Our galaxy is the Milky Way.'), V('orbit', 'Quỹ đạo', '/ˈɔːrbɪt/', '🛰️', 'The Moon orbits the Earth.'), V('gravity', 'Trọng lực', '/ˈɡrævəti/', '🍎', 'Gravity keeps us on the ground.'), V('telescope', 'Kính thiên văn', '/ˈtelɪskoʊp/', '🔭', 'We looked at Saturn through a telescope.'), V('comet', 'Sao chổi', '/ˈkɑːmɪt/', '☄️', 'A comet has a bright tail.'), V('satellite', 'Vệ tinh', '/ˈsætəlaɪt/', '📡', 'The satellite sends TV signals.'), V('universe', 'Vũ trụ', '/ˈjuːnɪvɜːrs/', '✨', 'The universe is very old.')] },
    dino: { name: 'Khủng long', emoji: '🦖', art: 'dino', kw: ['khung long', 'dinosaur', 'dino', 't-rex', 'hoa thach', 'jurassic'],
      n: { mover: 'Một con khủng long Velociraptor', speed: [30, 60], shooter: 'Một cỗ máy bắn đá thời tiền sử', obj: 'quả dừa', place: 'Khu bảo tồn khủng long', group: 'Một bảo tàng', item: 'bộ xương khủng long', attr: 'là loài ăn thịt', fall: 'Một quả trứng khủng long lăn khỏi vách đá', heavy: { name: 'Một con khủng long Brachiosaurus', t: [30, 50], area: [2, 4] }, device: 'đèn trưng bày hóa thạch', skin: 'ball' },
      vocab: [V('dinosaur', 'Khủng long', '/ˈdaɪnəsɔːr/', '🦖', 'Dinosaurs lived millions of years ago.'), V('fossil', 'Hóa thạch', '/ˈfɑːsl/', '🦴', 'Scientists found a fossil in the rock.'), V('extinct', 'Tuyệt chủng', '/ɪkˈstɪŋkt/', '☄️', 'Dinosaurs are extinct.'), V('predator', 'Động vật săn mồi', '/ˈpredətər/', '🦈', 'T-rex was a big predator.'), V('herbivore', 'Động vật ăn cỏ', '/ˈhɜːrbɪvɔːr/', '🌿', 'A herbivore eats only plants.'), V('skeleton', 'Bộ xương', '/ˈskelɪtn/', '💀', 'The museum has a huge skeleton.'), V('volcano', 'Núi lửa', '/vɑːlˈkeɪnoʊ/', '🌋', 'The volcano erupted.'), V('claw', 'Móng vuốt', '/klɔː/', '🐾', 'It had sharp claws.'), V('tail', 'Cái đuôi', '/teɪl/', '🦎', 'Its tail was very long.'), V('egg', 'Quả trứng', '/eɡ/', '🥚', 'Baby dinosaurs came out of eggs.')] },
    car: { name: 'Ô tô & đua xe', emoji: '🏎️', art: 'car', kw: ['o to', 'xe hoi', 'oto', 'dua xe', 'f1', 'car', 'sieu xe', 'xe may', 'xe'],
      n: { mover: 'Một chiếc xe đua', speed: [80, 200], shooter: 'Một chiếc xe nhảy cầu đóng thế', obj: 'chiếc xe', place: 'Bãi đỗ xe', group: 'Một đội đua', item: 'chiếc xe', attr: 'là xe điện', fall: 'Một chiếc cờ lê rơi từ cầu nâng', heavy: { name: 'Một ô tô', t: [1, 2], area: [0.08, 0.1] }, device: 'đèn pha ô tô', skin: 'car' },
      vocab: [V('wheel', 'Bánh xe', '/wiːl/', '🛞', 'A car has four wheels.'), V('brake', 'Phanh', '/breɪk/', '🛑', 'Press the brake to stop.'), V('speed', 'Tốc độ', '/spiːd/', '💨', 'The car reached top speed.'), V('driver', 'Tài xế', '/ˈdraɪvər/', '🧑‍✈️', 'The driver wore a helmet.'), V('race', 'Cuộc đua', '/reɪs/', '🏁', 'She won the race.'), V('tyre', 'Lốp xe', '/ˈtaɪər/', '⭕', 'We changed the flat tyre.'), V('engine', 'Động cơ', '/ˈendʒɪn/', '⚙️', 'The engine makes a loud noise.'), V('garage', 'Ga-ra', '/ɡəˈrɑːʒ/', '🏠', 'The car is in the garage.'), V('steering wheel', 'Vô lăng', '/ˈstɪrɪŋ wiːl/', '🎡', 'Hold the steering wheel with both hands.'), V('seat belt', 'Dây an toàn', '/siːt belt/', '🔒', 'Always wear your seat belt.')] },
    animal: { name: 'Động vật & thú cưng', emoji: '🐱', art: 'animal', kw: ['dong vat', 'meo', 'cho', 'thu cung', 'animal', 'cat', 'dog', 'pet', 'chim', 'ngua'],
      n: { mover: 'Một chú báo săn', speed: [60, 110], shooter: 'Một chú khỉ', obj: 'quả chuối', place: 'Chuồng nuôi thỏ', group: 'Một trại cứu hộ', item: 'chú mèo', attr: 'là mèo tam thể', fall: 'Một quả táo rơi từ cành cây', heavy: { name: 'Một chú voi', t: [4, 6], area: [0.4, 0.5] }, device: 'đèn sưởi chuồng gà', skin: 'ball' },
      vocab: [V('puppy', 'Chó con', '/ˈpʌpi/', '🐶', 'The puppy is playing with a ball.'), V('kitten', 'Mèo con', '/ˈkɪtn/', '🐱', 'The kitten drinks milk.'), V('paw', 'Bàn chân (thú)', '/pɔː/', '🐾', 'My cat licked its paw.'), V('feather', 'Lông vũ', '/ˈfeðər/', '🪶', 'Birds have colourful feathers.'), V('fur', 'Bộ lông (thú)', '/fɜːr/', '🧸', 'The rabbit has soft fur.'), V('zoo', 'Sở thú', '/zuː/', '🦁', 'We visited the zoo on Sunday.'), V('habitat', 'Môi trường sống', '/ˈhæbɪtæt/', '🌳', 'The forest is their habitat.'), V('elephant', 'Con voi', '/ˈelɪfənt/', '🐘', 'An elephant has a long trunk.'), V('giraffe', 'Hươu cao cổ', '/dʒəˈræf/', '🦒', 'A giraffe has a very long neck.'), V('vet', 'Bác sĩ thú y', '/vet/', '🩺', 'We took our dog to the vet.')] },
    music: { name: 'Âm nhạc', emoji: '🎵', art: 'music', kw: ['am nhac', 'nhac', 'music', 'hat', 'kpop', 'ca si', 'guitar', 'piano', 'rap'],
      n: { mover: 'Một chiếc xe chở ban nhạc', speed: [40, 70], shooter: 'Máy bắn pháo giấy sân khấu', obj: 'gói pháo giấy', place: 'Sân khấu ca nhạc', group: 'Một dàn hợp xướng', item: 'ca sĩ', attr: 'hát giọng nữ cao', fall: 'Một chiếc micro rơi từ giá đỡ', heavy: { name: 'Một cây đàn piano', t: [0.3, 0.5], area: [0.01, 0.02] }, device: 'đèn sân khấu', skin: 'ball' },
      vocab: [V('song', 'Bài hát', '/sɔːŋ/', '🎵', 'This is my favourite song.'), V('singer', 'Ca sĩ', '/ˈsɪŋər/', '🎤', 'She is a famous singer.'), V('guitar', 'Đàn ghi-ta', '/ɡɪˈtɑːr/', '🎸', 'He plays the guitar every evening.'), V('piano', 'Đàn piano', '/piˈænoʊ/', '🎹', 'I am learning the piano.'), V('drum', 'Cái trống', '/drʌm/', '🥁', 'The drum is very loud.'), V('rhythm', 'Nhịp điệu', '/ˈrɪðəm/', '🔁', 'Clap to the rhythm.'), V('melody', 'Giai điệu', '/ˈmelədi/', '🎼', 'The melody is beautiful.'), V('concert', 'Buổi hòa nhạc', '/ˈkɑːnsərt/', '🎫', 'We went to a concert.'), V('lyrics', 'Lời bài hát', '/ˈlɪrɪks/', '📝', 'I know all the lyrics.'), V('band', 'Ban nhạc', '/bænd/', '👩‍🎤', 'The band played for two hours.')] },
    game: { name: 'Trò chơi điện tử', emoji: '🎮', art: 'game', kw: ['game', 'tro choi', 'minecraft', 'lien quan', 'free fire', 'roblox', 'esport', 'choi game'],
      n: { mover: 'Nhân vật trong game', speed: [10, 30], shooter: 'Nhân vật trong game', obj: 'quả cầu năng lượng', place: 'Bản đồ xây dựng', group: 'Một đội game', item: 'người chơi', attr: 'đạt hạng Kim Cương', fall: 'Một khối gỗ rơi từ tháp', heavy: { name: 'Một cỗ máy khổng lồ trong game', t: [10, 20], area: [2, 4] }, device: 'đèn LED bàn phím', skin: 'ball' },
      vocab: [V('player', 'Người chơi', '/ˈpleɪər/', '🧑‍💻', 'Each player has three lives.'), V('level', 'Màn chơi / cấp độ', '/ˈlevl/', '🆙', 'I finished level ten.'), V('score', 'Điểm số', '/skɔːr/', '💯', 'My high score is 9,000.'), V('controller', 'Tay cầm', '/kənˈtroʊlər/', '🎮', 'Hold the controller with both hands.'), V('character', 'Nhân vật', '/ˈkærəktər/', '🦸', 'Choose your character.'), V('quest', 'Nhiệm vụ', '/kwest/', '🗺️', 'Complete the quest to win gold.'), V('reward', 'Phần thưởng', '/rɪˈwɔːrd/', '🎁', 'You get a reward every day.'), V('challenge', 'Thử thách', '/ˈtʃælɪndʒ/', '🏆', 'This challenge is very hard.'), V('victory', 'Chiến thắng', '/ˈvɪktəri/', '🥇', 'Our team got a victory.'), V('strategy', 'Chiến thuật', '/ˈstrætədʒi/', '♟️', 'You need a good strategy.')] },
    plane: { name: 'Máy bay', emoji: '✈️', art: 'plane', kw: ['may bay', 'plane', 'phi cong', 'hang khong', 'san bay', 'truc thang'],
      n: { mover: 'Một chiếc máy bay chở khách', speed: [600, 900], shooter: 'Một chiếc máy bay cứu trợ', obj: 'thùng hàng', place: 'Sân đỗ máy bay', group: 'Một hãng bay', item: 'chuyến bay', attr: 'bay quốc tế', fall: 'Một thùng hàng thả từ máy bay', heavy: { name: 'Một máy bay nhỏ', t: [2, 4], area: [0.1, 0.2] }, device: 'đèn đường băng', skin: 'plane' },
      vocab: [V('pilot', 'Phi công', '/ˈpaɪlət/', '🧑‍✈️', 'The pilot welcomed the passengers.'), V('airport', 'Sân bay', '/ˈerpɔːrt/', '🛫', 'We arrived at the airport early.'), V('wing', 'Cánh', '/wɪŋ/', '🪽', 'The plane has two wings.'), V('runway', 'Đường băng', '/ˈrʌnweɪ/', '🛬', 'The plane is on the runway.'), V('take off', 'Cất cánh', '/teɪk ɔːf/', '🛫', 'The plane will take off soon.'), V('land', 'Hạ cánh', '/lænd/', '🛬', 'We landed safely.'), V('passenger', 'Hành khách', '/ˈpæsɪndʒər/', '🧳', 'There are 180 passengers.'), V('altitude', 'Độ cao', '/ˈæltɪtuːd/', '📏', 'We are flying at a high altitude.'), V('cockpit', 'Buồng lái', '/ˈkɑːkpɪt/', '🕹️', 'The cockpit is full of buttons.'), V('helicopter', 'Trực thăng', '/ˈhelɪkɑːptər/', '🚁', 'A helicopter can fly straight up.')] },
    robot: { name: 'Robot & công nghệ', emoji: '🤖', art: 'robot', kw: ['robot', 'cong nghe', 'ai', 'lap trinh', 'may tinh', 'drone', 'dien tu'],
      n: { mover: 'Một robot giao hàng', speed: [4, 12], shooter: 'Một cánh tay robot', obj: 'quả bóng tennis', place: 'Phòng thí nghiệm robot', group: 'Một câu lạc bộ robot', item: 'robot', attr: 'dùng pin mặt trời', fall: 'Một chiếc drone tắt máy và rơi', heavy: { name: 'Một robot công nghiệp', t: [1, 2], area: [0.2, 0.5] }, device: 'đèn LED của robot', skin: 'ball' },
      vocab: [V('robot', 'Người máy', '/ˈroʊbɑːt/', '🤖', 'The robot can clean the floor.'), V('sensor', 'Cảm biến', '/ˈsensər/', '📶', 'The sensor detects light.'), V('battery', 'Pin', '/ˈbætəri/', '🔋', 'The battery is almost empty.'), V('program', 'Chương trình', '/ˈproʊɡræm/', '💾', 'I wrote a program for my robot.'), V('circuit', 'Mạch điện', '/ˈsɜːrkɪt/', '🔌', 'Check the circuit before you start.'), V('motor', 'Động cơ điện', '/ˈmoʊtər/', '⚙️', 'The motor turns the wheels.'), V('chip', 'Vi mạch', '/tʃɪp/', '🧩', 'A tiny chip controls everything.'), V('code', 'Mã lệnh', '/koʊd/', '👨‍💻', 'Let’s write some code.'), V('invent', 'Phát minh', '/ɪnˈvent/', '💡', 'She wants to invent a new robot.'), V('drone', 'Máy bay không người lái', '/droʊn/', '🛸', 'The drone took photos from the sky.')] },
    ocean: { name: 'Đại dương', emoji: '🐠', art: 'ocean', kw: ['dai duong', 'bien', 'ca', 'ocean', 'sea', 'ca map', 'tau ngam', 'cuu ho'],
      n: { mover: 'Một chiếc tàu ngầm', speed: [20, 40], shooter: 'Một chú cá heo', obj: 'quả bóng', place: 'Bể nuôi cá', group: 'Một thủy cung', item: 'con cá', attr: 'là cá hề', fall: 'Một chiếc phao rơi từ boong tàu', heavy: { name: 'Một chiếc tàu ngầm mini', t: [8, 12], area: [4, 6] }, device: 'đèn pha tàu ngầm', skin: 'ball' },
      vocab: [V('ocean', 'Đại dương', '/ˈoʊʃn/', '🌊', 'The Pacific is the largest ocean.'), V('whale', 'Cá voi', '/weɪl/', '🐋', 'The blue whale is huge.'), V('shark', 'Cá mập', '/ʃɑːrk/', '🦈', 'A shark has many teeth.'), V('coral', 'San hô', '/ˈkɔːrəl/', '🪸', 'Coral reefs are colourful.'), V('wave', 'Con sóng', '/weɪv/', '🌊', 'The waves are big today.'), V('octopus', 'Bạch tuộc', '/ˈɑːktəpəs/', '🐙', 'An octopus has eight arms.'), V('submarine', 'Tàu ngầm', '/ˌsʌbməˈriːn/', '⚓', 'The submarine went deep under the sea.'), V('island', 'Hòn đảo', '/ˈaɪlənd/', '🏝️', 'We sailed to a small island.'), V('dolphin', 'Cá heo', '/ˈdɑːlfɪn/', '🐬', 'Dolphins are very clever.'), V('tide', 'Thủy triều', '/taɪd/', '🌙', 'The tide comes in twice a day.')] }
  };

  function norm(s){ return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim(); }
  function rnd(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
  function round(x, d){ var k = Math.pow(10, d); return Math.round(x * k) / k; }

  /* ---------- Trạng thái ---------- */
  var state = LV.store.get('themes', null) || { keys: [], custom: {} };
  function save(){ LV.store.set('themes', state); document.dispatchEvent(new CustomEvent('lvthemechange')); }
  function packOf(k){ return PACKS[k] || state.custom[k] || null; }
  function active(){ for (var i = 0; i < state.keys.length; i++) { var p = packOf(state.keys[i]); if (p) return p; } return null; }
  function activeKey(){ for (var i = 0; i < state.keys.length; i++) if (packOf(state.keys[i])) return state.keys[i]; return null; }

  /* ---------- Bài toán theo chủ đề ---------- */
  var TEMPLATES = [
    function(n){ var v = rnd(n.speed[0], n.speed[1]), t = rnd(2, 5);
      return { type: 'short', topic: 'Chuyển động đều', q: n.mover + ' đi được ' + v * t + ' km trong ' + t + ' giờ. Vận tốc trung bình là bao nhiêu km/h?', a: v, ex: 'v = s / t = ' + v * t + ' / ' + t + ' = ' + v + ' km/h.' }; },
    function(n){ var v = Math.max(4, Math.round(rnd(n.speed[0], n.speed[1]) / 4) * 4), m = pick([15, 30, 45, 90]), d = v * m / 60;
      return { type: 'mc', topic: 'Chuyển động đều', q: n.mover + ' chạy với vận tốc ' + v + ' km/h trên quãng đường ' + LV.fmt(d) + ' km. Thời gian đi hết quãng đường là:', opts: [m + ' phút', (m + 15) + ' phút', Math.round(m / 2) + ' phút', (m * 2) + ' phút'], a: 0, ex: 't = s / v = ' + LV.fmt(d) + ' / ' + v + ' = ' + LV.fmt(m / 60, 3) + ' giờ = ' + m + ' phút.' }; },
    function(n){ var v0 = pick([10, 20, 30, 40]), al = pick([30, 45, 60]), R = round(v0 * v0 * Math.sin(2 * al * Math.PI / 180) / 10, 1);
      return { type: 'short', topic: 'Ném xiên', q: n.shooter + ' bắn ' + n.obj + ' với vận tốc ' + v0 + ' m/s, nghiêng ' + al + '° so với mặt đất (bỏ qua sức cản, g = 10 m/s²). Tầm xa là bao nhiêu mét? (làm tròn 1 chữ số thập phân)', a: R, tol: 0.15, ex: 'L = v₀²·sin2α / g = ' + v0 + '²·sin' + 2 * al + '° / 10 ≈ ' + LV.fmt(R, 1) + ' m.\n💡 Mở Vật lý → Ném xiên để xem ' + n.obj + ' bay!', physics: true }; },
    function(n){ var t = rnd(1, 4), h = 5 * t * t;
      return { type: 'short', topic: 'Rơi tự do', q: n.fall + ' ở độ cao ' + h + ' m (g = 10 m/s², bỏ qua sức cản). Sau bao nhiêu giây nó chạm đất?', a: t, ex: 'h = ½gt² ⇒ t = √(2h/g) = √(' + 2 * h + '/10) = ' + t + ' s.', physics: true }; },
    function(n){ var N = pick([20, 40, 60, 80, 120]), p = pick([10, 15, 25, 30, 40, 75]), k = N * p / 100;
      if (k !== Math.round(k)) { N = 40; p = 25; k = 10; }
      return { type: 'mc', topic: 'Tỉ số phần trăm', q: n.group + ' có ' + N + ' ' + n.item + ', trong đó ' + p + '% ' + n.attr + '. Có bao nhiêu ' + n.item + ' ' + n.attr + '?', opts: [String(k), String(k + 2), String(N - k), String(Math.round(N * p / 10))], a: 0, ex: N + ' × ' + p + '% = ' + k + '.' }; },
    function(n){ var w = rnd(4, 15), d = rnd(2, 8), S = w * (w + d);
      return { type: 'short', topic: 'Phương trình bậc hai', q: n.place + ' hình chữ nhật có chiều dài hơn chiều rộng ' + d + ' m và diện tích ' + S + ' m². Chiều rộng là bao nhiêu mét?', a: w, ex: 'Gọi chiều rộng x (x > 0): x(x + ' + d + ') = ' + S + ' ⇔ x² + ' + d + 'x − ' + S + ' = 0 ⇒ x = ' + w + ' (nhận), x = ' + (-(w + d)) + ' (loại).' }; },
    function(n){ var H = n.heavy, m = round(H.t[0] + Math.random() * (H.t[1] - H.t[0]), H.t[1] < 3 ? 1 : 0), A = round(H.area[0] + Math.random() * (H.area[1] - H.area[0]), 2), p = Math.round(m * 1000 * 10 / A);
      return { type: 'short', topic: 'Áp suất', q: H.name + ' có khối lượng ' + LV.fmt(m) + ' tấn, tổng diện tích tiếp xúc với mặt đất là ' + LV.fmt(A) + ' m². Áp suất tác dụng lên mặt đất là bao nhiêu Pa? (g = 10 m/s², làm tròn đến hàng đơn vị)', a: p, tol: 1, ex: 'F = P = m·g = ' + LV.fmt(m * 1000) + '·10 = ' + LV.fmt(m * 10000) + ' N.\np = F / S = ' + LV.fmt(m * 10000) + ' / ' + LV.fmt(A) + ' ≈ ' + p + ' Pa.', physics: true }; },
    function(n){ var U = pick([6, 12, 24]), P = pick([3, 6, 12, 24]), R = U * U / P, I = P / U;
      return { type: 'mc', topic: 'Điện học', q: 'Bóng ' + n.device + ' ghi ' + U + 'V – ' + P + 'W. Điện trở của đèn khi sáng bình thường là:', opts: [LV.fmt(R) + ' Ω', LV.fmt(U / P, 3) + ' Ω', LV.fmt(U * P) + ' Ω', LV.fmt(I, 3) + ' Ω'], a: 0, ex: 'R = U² / P = ' + U + '² / ' + P + ' = ' + LV.fmt(R) + ' Ω; I = P / U = ' + LV.fmt(I, 3) + ' A.\n💡 Thử vẽ “' + n.device + '” trong mục Mạch điện!', physics: true }; }
  ];
  function problems(count, onlyPhysics){
    var p = active(); if (!p) return [];
    var list = TEMPLATES.filter(function(t){ return !onlyPhysics || t(p.n).physics; });
    var out = [], used = {};
    for (var i = 0; i < count; i++) {
      var t = list[i % list.length];
      var q = t(p.n); q.gen = true; q.themed = p.emoji + ' ' + p.name;
      if (q.type === 'mc') { var seen = {}; q.opts = q.opts.filter(function(o){ if (seen[o]) return false; seen[o] = 1; return true; }); while (q.opts.length < 4) q.opts.push(String(q.opts.length * 7 + 3)); }
      out.push(q);
    }
    return out.sort(function(){ return Math.random() - 0.5; });
  }

  /* ---------- Gợi ý cho các khu học ---------- */
  function circuitExample(){
    var p = active(); if (!p) return null;
    return 'Mạch gồm (Đ nt R1) // R2. Đ (12V - 6W) là bóng ' + p.n.device + ', R1 = 24Ω, R2 = 48Ω, hiệu điện thế U = 24V. Đèn có sáng bình thường không?';
  }

  /* ---------- Tạo chủ đề mới (AI) ---------- */
  function matchPack(text){
    var q = norm(text), best = null, bestLen = 0;
    Object.keys(PACKS).forEach(function(k){
      PACKS[k].kw.concat([norm(PACKS[k].name)]).forEach(function(w){ if (q.indexOf(w) >= 0 && w.length > bestLen) { best = k; bestLen = w.length; } });
    });
    return best;
  }
  function genericPack(name){
    var nm = name.trim().replace(/^\w/, function(c){ return c.toUpperCase(); });
    return { name: nm, emoji: '⭐', art: 'star', custom: true,
      n: { mover: 'Một chiếc xe chở đồ ' + name, speed: [30, 60], shooter: 'Một bạn yêu ' + name, obj: 'quả bóng in hình ' + name, place: 'Khu trưng bày ' + name, group: 'Một câu lạc bộ ' + name, item: 'thành viên', attr: 'là thành viên mới', fall: 'Một mô hình ' + name + ' rơi từ kệ', heavy: { name: 'Một bức tượng ' + name, t: [1, 3], area: [0.5, 1] }, device: 'đèn trang trí ' + name, skin: 'ball' },
      vocab: [] };
  }
  function cfg(){ try { return JSON.parse(localStorage.getItem('lv_ai_cfg') || '{}'); } catch(e){ return {}; } }
  function createFromText(text){
    text = String(text || '').trim();
    if (!text) return Promise.reject(new Error('Hãy nhập sở thích'));
    var k = matchPack(text);
    if (k) return Promise.resolve({ key: k, pack: PACKS[k], via: 'match' });
    var c = cfg();
    if (!c.key) {
      var g = genericPack(text), key = 'c_' + norm(text).replace(/\W+/g, '_');
      state.custom[key] = g;
      return Promise.resolve({ key: key, pack: g, via: 'offline' });
    }
    var prompt = 'Học sinh Việt Nam thích chủ đề: "' + text + '". Hãy tạo một gói học tập theo chủ đề này, trả về DUY NHẤT JSON hợp lệ (không giải thích) theo mẫu:\n' +
      '{"name":"tên chủ đề tiếng Việt ngắn","emoji":"1 emoji","art":"một trong: tank, football, space, dino, car, animal, music, game, plane, robot, ocean, star","n":{"mover":"Một ... (vật/người di chuyển liên quan chủ đề)","speed":[min,max km/h thực tế],"shooter":"chủ thể ném/bắn","obj":"vật được ném/bắn","place":"một khu đất/khu vực hình chữ nhật","group":"Một nhóm/tổ chức","item":"danh từ đếm được","attr":"một đặc điểm của item","fall":"Một vật rơi từ trên cao","heavy":{"name":"Một vật nặng","t":[min,max tấn],"area":[min,max m² tiếp xúc]},"device":"tên một bóng đèn/thiết bị điện liên quan"},"vocab":[["english word","nghĩa tiếng Việt","/IPA/","emoji","câu ví dụ tiếng Anh ngắn"], ... đúng 10 từ]}\n' +
      'Nội dung an toàn, phù hợp học sinh, không bạo lực máu me.';
    return fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': c.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: c.model || 'claude-haiku-5-5', max_tokens: 1800, messages: [{ role: 'user', content: prompt }] })
    }).then(function(r){ return r.json(); }).then(function(j){
      var txt = (j.content || []).map(function(x){ return x.text || ''; }).join('');
      var m = /\{[\s\S]*\}/.exec(txt); if (!m) throw new Error('AI không trả về JSON');
      var p = JSON.parse(m[0]);
      if (!p.n || !p.vocab || !p.vocab.length) throw new Error('Thiếu dữ liệu');
      var base = genericPack(text);
      Object.keys(base.n).forEach(function(k2){ if (p.n[k2] == null) p.n[k2] = base.n[k2]; });
      if (!LV_ART || LV_ART.themes.indexOf(p.art) < 0) p.art = 'star';
      p.vocab = p.vocab.filter(function(v){ return Array.isArray(v) && v.length >= 2; }).slice(0, 12).map(function(v){ return [String(v[0]), String(v[1]), String(v[2] || ''), String(v[3] || '⭐'), String(v[4] || '')]; });
      p.custom = true; p.kw = [norm(text)];
      var key = 'c_' + norm(text).replace(/\W+/g, '_');
      state.custom[key] = p;
      return { key: key, pack: p, via: 'ai' };
    }).catch(function(err){
      var g = genericPack(text), key = 'c_' + norm(text).replace(/\W+/g, '_');
      state.custom[key] = g;
      return { key: key, pack: g, via: 'offline', err: err.message };
    });
  }

  /* ---------- Bộ chọn chủ đề ---------- */
  function openPicker(firstTime){
    var bg = document.createElement('div'); bg.className = 'modal-bg';
    var sel = state.keys.slice();
    function cardHTML(k, p){
      return '<button type="button" class="theme-pick' + (sel.indexOf(k) >= 0 ? ' on' : '') + '" data-k="' + k + '">' + LV_ART.theme(p.art) + '<b>' + esc(p.emoji + ' ' + p.name) + '</b></button>';
    }
    function render(){
      var h = '<div class="modal modal-wide"><h3>🎨 Bạn thích chủ đề gì?</h3><p class="note">' + (firstTime ? 'Chọn vài sở thích — ' : '') + 'AI sẽ biến bài toán, bài vật lý, từ vựng và mô phỏng thành chủ đề bạn thích. Ví dụ chọn <b>Xe tăng</b>: ném xiên thành xe tăng bắn đạn tập, bài áp suất dùng bánh xích, có bộ từ vựng về xe tăng…</p>' +
        '<div class="theme-grid">' + Object.keys(PACKS).map(function(k){ return cardHTML(k, PACKS[k]); }).join('') +
        Object.keys(state.custom).map(function(k){ return cardHTML(k, state.custom[k]); }).join('') + '</div>' +
        '<div class="field" style="margin-top:14px"><label>✨ Hoặc gõ sở thích riêng — AI sẽ tạo chủ đề mới</label><div class="row"><input id="th-new" placeholder="Ví dụ: tàu hỏa, siêu anh hùng, bóng rổ, mèo…" style="flex:1"><button class="btn btn-soft" id="th-make">Tạo chủ đề</button></div><p class="note" id="th-msg" style="margin-top:6px"></p></div>' +
        '<div class="row" style="margin-top:8px"><span class="note">' + sel.length + ' chủ đề đã chọn · chủ đề chọn đầu tiên được dùng chính</span><span class="spacer"></span><button class="btn btn-ghost" id="th-skip">' + (firstTime ? 'Để sau' : 'Đóng') + '</button><button class="btn btn-primary" id="th-ok">Lưu</button></div></div>';
      bg.innerHTML = h;
      bg.querySelectorAll('.theme-pick').forEach(function(b){ b.onclick = function(){ var k = b.getAttribute('data-k'), i = sel.indexOf(k); if (i >= 0) sel.splice(i, 1); else sel.push(k); render(); }; });
      bg.querySelector('#th-skip').onclick = function(){ if (firstTime) { state.asked = true; save(); } bg.remove(); };
      bg.querySelector('#th-ok').onclick = function(){ state.keys = sel; state.asked = true; save(); bg.remove(); var p = active(); LV.toast(p ? p.emoji + ' Đã áp dụng chủ đề: ' + p.name : 'Đã tắt chủ đề yêu thích'); LV.track('theme', { keys: sel.join(',') }); };
      var make = function(){
        var t = bg.querySelector('#th-new').value, msg = bg.querySelector('#th-msg');
        msg.textContent = '⏳ AI đang tạo chủ đề…';
        createFromText(t).then(function(r){
          if (sel.indexOf(r.key) < 0) sel.unshift(r.key);
          state.keys = sel; save(); render();
          var m2 = bg.querySelector('#th-msg');
          m2.innerHTML = r.via === 'match' ? '✅ Đã có sẵn chủ đề phù hợp: <b>' + esc(r.pack.name) + '</b>' : r.via === 'ai' ? '✅ Claude đã tạo chủ đề <b>' + esc(r.pack.name) + '</b> với ' + r.pack.vocab.length + ' từ vựng riêng.' : '✅ Đã tạo chủ đề <b>' + esc(r.pack.name) + '</b> (bài toán theo chủ đề). Bật kết nối Claude trong ⚙️ Cài đặt AI để AI tạo thêm bộ từ vựng riêng.' + (r.err ? ' <span class="muted">(' + esc(r.err) + ')</span>' : '');
        }, function(e){ msg.textContent = '⚠️ ' + e.message; });
      };
      bg.querySelector('#th-make').onclick = make;
      bg.querySelector('#th-new').onkeydown = function(e){ if (e.key === 'Enter') make(); };
    }
    render();
    bg.addEventListener('click', function(e){ if (e.target === bg) bg.remove(); });
    LV_HOST().appendChild(bg);
  }

  /* ---------- Tranh minh họa đầu mỗi khu học ---------- */
  function decorateHeads(){
    var p = active();
    document.querySelectorAll('.module').forEach(function(m){
      var key = m.id.replace('mod-', ''), head = m.querySelector('.mod-head');
      if (!head) return;
      var art = head.querySelector('.mod-art');
      if (!art) { art = document.createElement('div'); art.className = 'mod-art'; head.appendChild(art); head.classList.add('has-art'); }
      art.innerHTML = LV_ART.module(key) + (p ? '<div class="theme-sticker" title="Chủ đề yêu thích: ' + esc(p.name) + '">' + LV_ART.theme(p.art) + '</div>' : '');
    });
    var chip = document.getElementById('theme-chip');
    if (chip) chip.innerHTML = p ? p.emoji + ' ' + esc(p.name) : '🎨 Chọn chủ đề';
  }

  window.LVTheme = {
    packs: PACKS, state: function(){ return state; }, active: active, activeKey: activeKey,
    vocab: function(){ var p = active(); return p ? p.vocab : []; },
    problems: problems, circuitExample: circuitExample, open: openPicker,
    createFromText: function(t){ return createFromText(t).then(function(r){ if (state.keys.indexOf(r.key) < 0) state.keys.unshift(r.key); else { state.keys.splice(state.keys.indexOf(r.key), 1); state.keys.unshift(r.key); } save(); return r; }); },
    skin: function(){ var p = active(); return p ? p.n.skin : null; }
  };

  document.addEventListener('lvthemechange', decorateHeads);
  function bootThemes(){
    decorateHeads();
    var chip = document.getElementById('theme-chip');
    if (chip) chip.onclick = function(){ openPicker(false); };
    if (!window.LV_EMBED && !state.asked && !state.keys.length) setTimeout(function(){ openPicker(true); }, 700);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootThemes); else bootThemes();
})();
