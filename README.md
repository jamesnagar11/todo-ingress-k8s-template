# Todo ingress lab

The [ingress rules](ops/ingress/manifest.yml) route three hosts on the same controller. Each uses the root path.

| Host | Service | Workload |
| --- | --- | --- |
| todo.com | next-svc | [Next.js](ops/next/manifest.yml) |
| todo-client.com | react-svc | [React](ops/react/manifest.yml) |
| todo-backend.com | backend-svc | [API](ops/backend/manifest.yml) |

## Verify routing locally

With the controller and workloads running in your lab, forward the controller’s HTTP port to local port 8080. Send the host header explicitly so requests stay on your machine.

```sh
for host in todo.com todo-client.com todo-backend.com; do
  curl -i -H "Host: $host" http://127.0.0.1:8080/
done
```

For a controller 404, compare the host and ingress class with `kubectl describe ingress todo-ingress`. For a 503, inspect `kubectl get svc,endpointslices` in the application namespace and compare selectors with pod labels. If only API calls fail, check the [database workload](ops/db/manifest.yml).
