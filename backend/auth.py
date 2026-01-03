# Dummy authentication logic
def authenticate(username: str, password: str):
    if username == "admin" and password == "admin":
        return True
    return False
