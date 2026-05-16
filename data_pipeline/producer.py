import json
import time
import random
from kafka import KafkaProducer

def get_producer():
    try:
        producer = KafkaProducer(
            bootstrap_servers=['localhost:9092'],
            value_serializer=lambda x: json.dumps(x).encode('utf-8')
        )
        return producer
    except Exception as e:
        print(f"Failed to connect to Kafka: {e}")
        return None

def generate_event():
    events = ['attendance', 'payment', 'inquiry']
    event_type = random.choice(events)
    return {
        "event_type": event_type,
        "student_id": random.randint(1, 100),
        "timestamp": int(time.time()),
        "value": random.uniform(10, 100) if event_type == 'payment' else 1
    }

if __name__ == "__main__":
    producer = get_producer()
    if producer:
        print("Starting mock event producer...")
        for _ in range(10):
            event = generate_event()
            producer.send('institute_events', value=event)
            print(f"Sent: {event}")
            time.sleep(1)
        producer.flush()
    else:
        print("Mock producer running without actual Kafka connection.")
