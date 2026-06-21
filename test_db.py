from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

engine = create_engine('sqlite:///./backend/studyos.db')
Session = sessionmaker(bind=engine)
session = Session()
result = session.execute('SELECT * FROM library_items').fetchall()
print(result)
