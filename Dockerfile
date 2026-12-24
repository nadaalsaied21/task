FROM ubuntu:24.04
WORKDIR /app
COPY student.txt .
CMD ["cat", "student.txt"]
