from sqlalchemy import select

from .database import Base, SessionLocal, engine
from .models import Node, Question

# topic: (question, choices separated by |, index of the right choice)
QUESTIONS = {
    "Electric Current and Ohm's Law": [
        ("A 12 V battery is connected to 4 Ω. What is the current?", "48 A|3 A|8 A", 1),
        ("What is the unit of resistance?", "Volt|Ampere|Ohm", 2),
        ("Voltage stays the same and resistance doubles. The current...", "halves|doubles|stays the same", 0),
    ],
    "Stack": [
        ("Which order does a stack follow?", "First in, first out|Last in, first out|Random", 1),
        ("Push 1, 2, 3 and then pop once. What comes out?", "1|2|3", 2),
        ("Which operation adds an item?", "Push|Pop|Peek", 0),
    ],
}

# Sample data only. Check it against the official syllabus before the demo.
PATHS = [
    [("country", "India"), ("board", "Tamil Nadu State Board"), ("medium", "English Medium"),
     ("class", "Class 10"), ("subject", "Science"), ("textbook", "Sample Science Book"),
     ("chapter", "Electricity"), ("topic", "Electric Current and Ohm's Law")],
    [("country", "India"), ("university", "Anna University"), ("degree", "B.Tech"),
     ("department", "AI & DS"), ("year", "Year 2"), ("semester", "Semester 3"),
     ("subject", "Data Structures"), ("textbook", "Sample DS Book"),
     ("chapter", "Linear Data Structures"), ("topic", "Stack")],
]


def seed():
    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        for path in PATHS:
            parent_id = None
            for type_, name in path:
                node = db.scalar(select(Node).where(
                    Node.parent_id == parent_id, Node.type == type_, Node.name == name))
                if node is None:
                    node = Node(parent_id=parent_id, type=type_, name=name)
                    db.add(node)
                    db.flush()
                parent_id = node.id
        for topic, items in QUESTIONS.items():
            node = db.scalar(select(Node).where(Node.type == "topic", Node.name == topic))
            if not db.scalar(select(Question).where(Question.topic_id == node.id)):
                db.add_all(Question(topic_id=node.id, text=t, options=o, correct=c) for t, o, c in items)
        db.commit()


if __name__ == "__main__":
    seed()
    print("Sample content ready")
