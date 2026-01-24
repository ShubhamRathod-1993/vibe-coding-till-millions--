import pytest
from fastapi.testclient import TestClient
from src.main import app
from src.utils.database import get_db, Base
from src.models.user import User
from src.config import settings
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# Test database setup
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Import Base after setting up the path
from models.user import Base

# Create tables
Base.metadata.create_all(bind=engine)

# Dependency override
def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

def test_register_user():
    # Test successful registration
    response = client.post(
        "/api/v1/register",
        json={
            "username": "testuser",
            "email": "test@example.com",
            "password": "Test@1234"
        }
    )
    assert response.status_code == 200
    assert response.json()["username"] == "testuser"
    assert response.json()["email"] == "test@example.com"
    
    # Test duplicate username
    response = client.post(
        "/api/v1/register",
        json={
            "username": "testuser",
            "email": "test2@example.com",
            "password": "Test@1234"
        }
    )
    assert response.status_code == 400
    assert "already registered" in response.json()["detail"]
    
    # Test weak password
    response = client.post(
        "/api/v1/register",
        json={
            "username": "testuser2",
            "email": "test2@example.com",
            "password": "weak"
        }
    )
    assert response.status_code == 422

def test_login():
    # Test successful login
    response = client.post(
        "/api/v1/token",
        data={
            "username": "testuser",
            "password": "Test@1234"
        }
    )
    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.json()["token_type"] == "bearer"
    
    # Test invalid credentials
    response = client.post(
        "/api/v1/token",
        data={
            "username": "testuser",
            "password": "wrongpassword"
        }
    )
    assert response.status_code == 401
    assert "Incorrect username or password" in response.json()["detail"]

def test_protected_endpoint():
    # First, get a valid token
    login_response = client.post(
        "/api/v1/token",
        data={
            "username": "testuser",
            "password": "Test@1234"
        }
    )
    
    token = login_response.json()["access_token"]
    
    # Test protected endpoint with valid token
    response = client.get(
        "/api/v1/users/me",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    assert response.json()["username"] == "testuser"
    
    # Test protected endpoint without token
    response = client.get("/api/v1/users/me")
    assert response.status_code == 401

# Cleanup after tests
def teardown_module(module):
    import os
    if os.path.exists("test.db"):
        os.remove("test.db")

if __name__ == "__main__":
    pytest.main([__file__, "-v"])
