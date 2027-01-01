from sqlalchemy import select

from .database import Base, SessionLocal, engine
from .models import Node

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
        db.commit()


if __name__ == "__main__":
    seed()
    print("Sample content ready")
