// Arduino Uno simple serial on/off for LED 13
int led = 13;
void setup() {
  pinMode(led, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (Serial.available()) {
    char c = Serial.read();
    if (c == '1') digitalWrite(led, HIGH);
    else if (c == '0') digitalWrite(led, LOW);
  }
  // optional: send simulated readings every 5 seconds
  // Serial.println("ABS:12,CONC:160,TRANS:20");
  delay(100);
}
