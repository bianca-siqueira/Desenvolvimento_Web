from sqlmodel import Session, create_engine

from app.core.config import obter_database_url

DATABASE_URL = obter_database_url()
engine_options = {"pool_pre_ping": True}

if DATABASE_URL.startswith("sqlite"):
    engine_options["connect_args"] = {"check_same_thread": False}
else:
    engine_options["pool_size"] = 5
    engine_options["max_overflow"] = 5

engine = create_engine(DATABASE_URL, **engine_options)


def get_session():
    with Session(engine) as session:
        yield session
