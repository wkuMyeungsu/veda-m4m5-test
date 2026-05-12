const examData = [
  {
    "subject": "M4",
    "category": "CPU 아키텍처",
    "keyword": "동작 모드 (Operating Mode)",
    "concept": "Cortex-M4 프로세서는 사용자 프로그램을 실행하는 Thread 모드와 예외/인터럽트를 처리하는 Handler 모드로 구분됩니다. 전원 인가 시 기본적으로 Thread 모드에서 시작하며, 인터럽트 발생 시에만 Handler 모드로 전환되어 특권 권한을 행사합니다.",
    "question": "사용자 애플리케이션이 실행되는 기본 모드와 인터럽트 발생 시 전환되는 모드를 순서대로 쓰시오.",
    "answer": "Thread, Handler"
  },
  {
    "subject": "M4",
    "category": "CPU 아키텍처",
    "keyword": "실행 상태 (Execution State)",
    "concept": "CPU가 명령어를 해석하는 방식을 의미합니다. Cortex-M4는 항상 Thumb 상태(T=1)로 고정되어 동작하며, 이전 세대 ARM 아키텍처와 달리 32비트 ARM 명령어를 직접 실행하는 ARM 상태와 수시로 상태를 전환(Interworking)하지 않습니다.",
    "question": "Cortex-M4 프로세서가 32비트 ARM 명령어를 실행하기 위해 ARM 상태로 전환할 수 있는지 여부를 쓰고 이유를 설명하시오.",
    "answer": "불가능, Thumb-2 기술을 사용하며 상태가 고정됨"
  },
  {
    "subject": "M4",
    "category": "CPU 아키텍처",
    "keyword": "S 접미사 (subs)",
    "concept": "연산 결과에 따라 NZCV(Negative, Zero, Carry, Overflow) 플래그 비트를 업데이트하도록 명시하는 접미사입니다. `SUBS`와 같이 사용되며, 이 접미사가 붙지 않은 명령어는 연산 결과가 PSR의 플래그 비트에 영향을 주지 않습니다.",
    "question": "`SUB R0, R1, R2`와 `SUBS R0, R1, R2`의 차이점은 무엇인가?",
    "answer": "S가 붙은 명령어만 연산 결과에 따라 xPSR의 플래그 비트를 갱신함"
  },
  {
    "subject": "M4",
    "category": "CPU 아키텍처",
    "keyword": "xPSR",
    "concept": "APSR(N,Z,C,V,Q 플래그), IPSR(현재 익셉션 번호), EPSR(T비트 포함)의 세 레지스터가 하나로 합쳐진 구조입니다. 소프트웨어적으로는 MRS/MSR 명령어로 접근하며, M 시리즈는 항상 Thumb 상태(T=1)임을 보장합니다.",
    "question": "현재 발생한 인터럽트나 익셉션의 번호를 확인하기 위해 참조해야 하는 xPSR 내의 하위 레지스터 명칭은?",
    "answer": "IPSR"
  },
  {
    "subject": "M4",
    "category": "CPU 아키텍처",
    "keyword": "Thumb (-2)",
    "concept": "ARM(32bit)의 강력한 기능과 Thumb(16bit)의 높은 코드 밀도를 혼합한 명령어 세트 기술입니다. Cortex-M 시리즈에서는 항상 T 비트가 활성화되어야 하며, 이는 분기 주소의 최하위 비트(LSB)가 1로 설정됨으로써 하드웨어에 전달됩니다.",
    "question": "Cortex-M 시리즈에서 명령어의 하위 1비트(LSB)가 1이어야 하는 이유는 무엇과 관련이 있는가?",
    "answer": "Thumb 상태임을 나타내기 위함"
  },
  {
    "subject": "M4",
    "category": "메모리 및 레지스터 제어",
    "keyword": "BSRR",
    "concept": "Bit Set/Reset Register의 약자로, 하드웨어적으로 원자적(Atomic)인 비트 조작을 지원합니다. ODR 레지스터를 사용할 때 발생하는 Read-Modify-Write(RMW) 과정에서의 경쟁 조건을 방지하여 멀티태스킹 및 인터럽트 환경에서 안전하게 핀을 제어합니다.",
    "question": "멀티태스킹 환경에서 ODR 대신 BSRR을 사용하여 핀을 제어해야 하는 가장 큰 이유는?",
    "answer": "읽고 수정하고 쓰는 과정(RMW) 중에 발생할 수 있는 동시성 문제/경쟁 조건을 하드웨어적으로 방지하기 위해"
  },
  {
    "subject": "M4",
    "category": "메모리 및 레지스터 제어",
    "keyword": "Pending Register Clear",
    "concept": "인터럽트 처리가 완료되었음을 하드웨어에 알리기 위해 해당 펜딩 비트를 초기화하는 방식입니다. STM32에서는 해당 비트에 '1'을 써넣음으로써(Write 1 to clear) 비트를 0으로 만드는 특수한 회로 구조를 가집니다.",
    "question": "EXTI_PR 레지스터의 특정 비트가 1이 되어 인터럽트가 발생했다. 이를 초기화(Clear)하기 위해 해당 비트에 써야 할 값은?",
    "answer": "1"
  },
  {
    "subject": "M4",
    "category": "메모리 및 레지스터 제어",
    "keyword": "BASEPRI",
    "concept": "특정 우선순위 값보다 큰 숫자를 가진(즉, 우선순위가 낮은) 모든 인터럽트를 일괄적으로 차단(Masking)하는 레지스터입니다. 시스템에서 가장 긴급한 실시간 태스크를 수행할 때 불필요한 낮은 순위의 간섭을 막기 위해 사용됩니다.",
    "question": "BASEPRI 레지스터에 5라는 값을 설정했을 때, 우선순위가 3인 인터럽트와 7인 인터럽트 중 차단되는 것은 무엇인가?",
    "answer": "우선순위 7, 숫자가 큰 쪽이 낮은 우선순위이므로 차단됨"
  },
  {
    "subject": "M4",
    "category": "메모리 및 레지스터 제어",
    "keyword": "전원 용어",
    "concept": "CMOS 회로에서는 VDD(Drain/+)와 VSS(Source/GND)를 사용하고, BJT 계열에서는 VCC(Collector/+)와 VEE(Emitter/-)를 사용합니다. GND는 디지털 공통 그라운드, AGND는 아날로그 전용 그라운드입니다.",
    "question": "CMOS 회로(FET 계열)에서 전원의 (+)단자와 GND를 지칭하는 용어를 각각 쓰시오.",
    "answer": "VDD, VSS"
  },
  {
    "subject": "M4",
    "category": "주변장치 및 클럭/타이머",
    "keyword": "하드웨어 매핑 (PA5 / PC13)",
    "concept": "STM32 Nucleo-F401RE 보드에서 사용자 인터페이스 핀 번호입니다. PA5는 보드상의 초록색 LED(LD2)와 연결되어 있으며, PC13은 파란색 사용자 버튼(B1)과 연결되어 있습니다.",
    "question": "Nucleo-F401RE 보드에서 사용자 파란색 버튼(B1)은 어떤 포트의 몇 번 핀에 연결되어 있는가?",
    "answer": "GPIOC, 13번 핀"
  },
  {
    "subject": "M4",
    "category": "주변장치 및 클럭/타이머",
    "keyword": "8 MHz (HSE)",
    "concept": "HSE(High Speed External)는 외부 크리스탈 클럭을 의미합니다. STM32 보드 외부에 장착되어 안정적인 기본 클럭 신호를 제공하며, PLL 장치를 통해 시스템 주파수를 84MHz까지 높이는 기준 신호가 됩니다.",
    "question": "보드 외부에 장착된 고속 클럭 소스(HSE)의 기본 주파수는 얼마인가?",
    "answer": "8 MHz"
  },
  {
    "subject": "M4",
    "category": "주변장치 및 클럭/타이머",
    "keyword": "PSC (Prescaler)",
    "concept": "시스템 클럭을 분주하여 타이머 카운터의 속도를 늦추는 레지스터입니다. (PSC+1)만큼 클럭을 나누어 타이머가 1초에 몇 번 셀지를 결정하며, 이를 통해 인간이 인지 가능한 ms/s 단위의 주기를 생성합니다.",
    "question": "84MHz 클럭을 1kHz(1ms 주기)로 카운트하게 만들고 싶을 때, PSC 레지스터에 설정해야 할 이론적 값은?",
    "answer": "83999"
  },
  {
    "subject": "M4",
    "category": "주변장치 및 클럭/타이머",
    "keyword": "ARR (Auto-Reload Register)",
    "concept": "타이머 카운터의 최대 도달 범위를 설정하는 레지스터입니다. 카운터(CNT)가 이 값에 도달하면 인터럽트를 발생시키고 다시 0부터 시작합니다. 타이머의 전체 반복 주기를 결정하는 핵심 설정값입니다.",
    "question": "타이머의 카운트 범위가 0~999가 되도록 설정하려면 ARR 레지스터에 어떤 값을 써야 하는가?",
    "answer": "999"
  },
  {
    "subject": "M4",
    "category": "주변장치 및 클럭/타이머",
    "keyword": "SysTick",
    "concept": "Cortex-M 코어 내부의 24비트 타이머로, 주로 1ms 주기의 시스템 틱을 생성합니다. HAL_Delay() 함수가 시간을 측정하는 기준이 되며, 실시간 운영체제(RTOS)의 스케줄링 기준 클럭으로도 필수적입니다.",
    "question": "HAL_Delay(1000) 함수가 시간을 재기 위해 내부적으로 사용하는 타이머의 명칭은?",
    "answer": "SysTick 타이머"
  },
  {
    "subject": "M4",
    "category": "주변장치 및 클럭/타이머",
    "keyword": "Edge Trigger",
    "concept": "전압 신호가 변하는 순간에 반응하는 방식입니다. 신호가 Low에서 High로 갈 때를 Rising, High에서 Low로 갈 때를 Falling이라고 합니다. 풀업 저항이 달린 버튼은 눌릴 때 전압이 떨어지므로 Falling Edge로 설정합니다.",
    "question": "풀업 저항이 달린 스위치를 누르는 순간(High -> Low) 인터럽트가 발생하게 하려면 어떤 에지를 선택해야 하는가?",
    "answer": "Falling Edge"
  },
  {
    "subject": "M5",
    "category": "파일 시스템 및 권한 관리",
    "keyword": "chmod (8진수)",
    "concept": "파일 권한을 r(4), w(2), x(1)의 합산 숫자로 표현하여 지정하는 방식입니다. 3자리 숫자는 각각 소유자, 그룹, 기타 사용자의 권한을 의미합니다.",
    "question": "rwxr-xr-x 권한을 8진수 표기법으로 나타내면?",
    "answer": "755"
  },
  {
    "subject": "M5",
    "category": "파일 시스템 및 권한 관리",
    "keyword": "chmod (의미 표기법)",
    "concept": "u(User), g(Group), o(Other), a(All) 문자와 +, - 기호를 사용하여 특정 권한만 가감하는 방식입니다. 명령어 조합이 직관적이며 기존 권한을 부분적으로 수정할 때 유용합니다.",
    "question": "기존 권한은 유지하면서 그룹(Group)에게만 쓰기(w) 권한을 추가하는 명령어를 쓰시오.",
    "answer": "chmod g+w 파일명"
  },
  {
    "subject": "M5",
    "category": "파일 시스템 및 권한 관리",
    "keyword": "i-node",
    "concept": "리눅스 파일 시스템에서 파일의 실제 데이터 위치, 소유주, 권한 등의 메타데이터를 담고 있는 구조체입니다. 모든 파일은 고유한 i-node 번호를 가지며, 파일 이름과는 별개로 관리됩니다.",
    "question": "리눅스 파일 시스템에서 i-node에 포함되지 않는 정보는 무엇인가?",
    "answer": "파일 이름"
  },
  {
    "subject": "M5",
    "category": "파일 시스템 및 권한 관리",
    "keyword": "Hard Link",
    "concept": "원본 파일과 동일한 i-node 번호를 가리키는 별칭입니다. 원본 파일이 삭제되어도 하드 링크가 남아 있으면 데이터는 사라지지 않습니다. 파일 시스템 경계를 넘을 수 없다는 제약이 있습니다.",
    "question": "하드 링크가 원본 파일과 다른 파일 시스템에 존재할 수 없는 이유는?",
    "answer": "i-node 번호는 각 파일 시스템 내에서만 고유하기 때문"
  },
  {
    "subject": "M5",
    "category": "파일 시스템 및 권한 관리",
    "keyword": "Symbolic Link",
    "concept": "원본 파일의 경로명을 텍스트로 담고 있는 특수 파일입니다. 윈도우의 바로가기와 유사하며, 파일 시스템과 디렉터리를 가리지 않고 자유롭게 연결할 수 있습니다.",
    "question": "원본 파일이 삭제되었을 때 심볼릭 링크 파일은 어떻게 되는가?",
    "answer": "파일은 남아있으나 연결이 끊어져(Dangling) 기능을 상실함"
  },
  {
    "subject": "M5",
    "category": "프로세스 아키텍처 및 시그널",
    "keyword": "PID 1 (systemd)",
    "concept": "리눅스 부팅 후 커널이 사용자 영역에서 가장 먼저 실행하는 최초의 프로세스입니다. 모든 사용자 프로세스의 조상이 되며, 시스템 서비스 제어 및 좀비 프로세스 관리 역할을 수행합니다.",
    "question": "리눅스 커널이 부팅을 마치고 사용자 영역에서 가장 먼저 실행하는 프로세스의 PID와 이름은?",
    "answer": "PID 1, systemd"
  }
];
